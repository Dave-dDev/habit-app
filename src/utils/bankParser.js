// Bank statement parser for detecting recurring subscription charges
// Supports CSV and PDF formats

import { detectService } from '../data/servicePatterns';
import { calculateNextBillingDate } from '../data/subscriptionData';

/**
 * Parse CSV bank statement and detect recurring charges
 */
export const parseCSV = (csvText) => {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length < 2) return [];

  // Detect header row (case-insensitive)
  const header = lines[0].toLowerCase();
  const headers = header.split(',').map(h => h.trim().replace(/"/g, ''));
  
  // Find column indices
  const dateIndex = headers.findIndex(h => 
    h.includes('date') || h.includes('time')
  );
  const descriptionIndex = headers.findIndex(h => 
    h.includes('description') || h.includes('merchant') || h.includes('payee') || h.includes('name')
  );
  const amountIndex = headers.findIndex(h => 
    h.includes('amount') || h.includes('debit') || h.includes('value')
  );

  if (dateIndex === -1 || descriptionIndex === -1 || amountIndex === -1) {
    throw new Error('Could not find required columns (date, description, amount) in CSV');
  }

  // Parse transactions
  const transactions = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < headers.length) continue;

    const date = parseDate(values[dateIndex]);
    const description = values[descriptionIndex];
    const amount = parseAmount(values[amountIndex]);

    if (date && description && amount && amount < 0) {
      transactions.push({
        date,
        description: description.replace(/"/g, '').trim(),
        amount: Math.abs(amount)
      });
    }
  }

  return detectRecurringCharges(transactions);
};

/**
 * Parse a single CSV line (handles quoted values)
 */
const parseCSVLine = (line) => {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};

/**
 * Parse date from various formats
 */
const parseDate = (dateStr) => {
  if (!dateStr) return null;
  
  const clean = dateStr.replace(/"/g, '').trim();
  const date = new Date(clean);
  
  if (isNaN(date.getTime())) return null;
  return date;
};

/**
 * Parse amount from various formats
 */
const parseAmount = (amountStr) => {
  if (!amountStr) return null;
  
  const clean = amountStr.replace(/["$,]/g, '').trim();
  const amount = parseFloat(clean);
  
  if (isNaN(amount)) return null;
  return amount;
};

/**
 * Detect recurring charges from transaction list
 */
const detectRecurringCharges = (transactions) => {
  if (transactions.length === 0) return [];

  // Group by similar descriptions and amounts
  const groups = new Map();

  transactions.forEach(transaction => {
    const service = detectService(transaction.description);
    const key = service 
      ? `${service.name}-${transaction.amount}`
      : `${normalizeDescription(transaction.description)}-${transaction.amount}`;

    if (!groups.has(key)) {
      groups.set(key, {
        service: service,
        normalizedDescription: normalizeDescription(transaction.description),
        amount: transaction.amount,
        transactions: []
      });
    }

    groups.get(key).transactions.push(transaction);
  });

  // Filter for recurring patterns (at least 2 occurrences)
  const recurringCharges = [];
  
  groups.forEach((group, key) => {
    if (group.transactions.length < 2) return;

    // Sort transactions by date
    const sorted = group.transactions.sort((a, b) => a.date - b.date);
    
    // Calculate average interval between charges
    const intervals = [];
    for (let i = 1; i < sorted.length; i++) {
      const daysDiff = Math.floor((sorted[i].date - sorted[i-1].date) / (1000 * 60 * 60 * 24));
      intervals.push(daysDiff);
    }

    // Determine billing cycle based on average interval
    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    let billingCycle = 'monthly';
    
    if (avgInterval <= 9) billingCycle = 'weekly';
    else if (avgInterval <= 45) billingCycle = 'monthly';
    else if (avgInterval <= 100) billingCycle = 'quarterly';
    else billingCycle = 'yearly';

    // Calculate next billing date
    const lastCharge = sorted[sorted.length - 1];
    const nextBillingDate = calculateNextBillingDate(lastCharge.date, billingCycle);

    // Detect service info
    const service = group.service || {
      name: group.normalizedDescription.substring(0, 30),
      category: 'Other',
      defaultBillingCycle: billingCycle,
      cancellationUrl: null,
      supportPhone: null
    };

    recurringCharges.push({
      name: service.name,
      service: service.name,
      amount: group.amount,
      currency: 'USD',
      billingCycle,
      nextBillingDate: nextBillingDate.toISOString(),
      status: 'active',
      category: service.category,
      autoDetected: true,
      source: 'bank_import',
      notes: `Detected from ${sorted.length} transactions`,
      cancellationInstructions: {
        url: service.cancellationUrl,
        phone: service.supportPhone
      },
      sampleTransactions: sorted.slice(-3), // Keep last 3 for reference
      confidence: Math.min(sorted.length * 20, 100) // Higher confidence with more occurrences
    });
  });

  return recurringCharges.sort((a, b) => b.amount - a.amount);
};

/**
 * Normalize description for grouping
 */
const normalizeDescription = (description) => {
  return description
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .substring(0, 50);
};

/**
 * Parse PDF bank statement
 */
export const parsePDF = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      try {
        // Dynamic import of pdf-parse
        const pdfParse = (await import('pdf-parse')).default;
        const buffer = e.target.result;
        const data = await pdfParse(buffer);
        
        // Extract text and try to parse as CSV-like data
        const text = data.text;
        const transactions = extractTransactionsFromPDFText(text);
        
        if (transactions.length === 0) {
          resolve([]);
          return;
        }
        
        const recurringCharges = detectRecurringCharges(transactions);
        resolve(recurringCharges);
      } catch (error) {
        reject(new Error('Failed to parse PDF: ' + error.message));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Extract transactions from PDF text (basic pattern matching)
 */
const extractTransactionsFromPDFText = (text) => {
  const transactions = [];
  const lines = text.split('\n');
  
  // Pattern for date (various formats)
  const datePattern = /(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}[/-]\d{1,2}[/-]\d{1,2})/;
  // Pattern for amount
  const amountPattern = /\$?\s*-?\s*\$?\s*[\d,]+\.?\d*/g;
  
  lines.forEach(line => {
    const dateMatch = line.match(datePattern);
    const amountMatches = line.match(amountPattern);
    
    if (dateMatch && amountMatches) {
      const date = parseDate(dateMatch[0]);
      const amount = parseAmount(amountMatches[amountMatches.length - 1]); // Last amount is usually the transaction amount
      
      if (date && amount && amount < 0) {
        const description = line
          .replace(dateMatch[0], '')
          .replace(amountPattern, '')
          .trim()
          .substring(0, 100);
        
        if (description) {
          transactions.push({
            date,
            description,
            amount: Math.abs(amount)
          });
        }
      }
    }
  });
  
  return transactions;
};

/**
 * Main parser function - routes to CSV or PDF parser
 */
export const parseBankStatement = async (file) => {
  const fileName = file.name.toLowerCase();
  
  if (fileName.endsWith('.csv')) {
    const text = await file.text();
    return parseCSV(text);
  } else if (fileName.endsWith('.pdf')) {
    return await parsePDF(file);
  } else {
    throw new Error('Unsupported file format. Please upload a CSV or PDF file.');
  }
};
