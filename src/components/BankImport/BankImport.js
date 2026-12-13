import React, { useState, useCallback } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { useGamification } from '../../contexts/GamificationContext';
import { parseBankStatement } from '../../utils/bankParser';
import Button from '../shared/Button';
import LoadingSpinner from '../shared/LoadingSpinner';
import { Upload, FileText, AlertCircle, CheckCircle, X } from 'lucide-react';
import './BankImport.css';

const BankImport = ({ onClose, onImportComplete }) => {
  const { addSubscriptions } = useSubscriptions();
  const { awardAction, markImported } = useGamification();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [detectedSubscriptions, setDetectedSubscriptions] = useState([]);
  const [selectedSubscriptions, setSelectedSubscriptions] = useState(new Set());

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    const fileName = file.name.toLowerCase();
    
    if (!fileName.endsWith('.csv') && !fileName.endsWith('.pdf')) {
      setError('Please upload a CSV or PDF file');
      return;
    }

    setFile(file);
    setError(null);
    setLoading(true);

    try {
      const subscriptions = await parseBankStatement(file);
      setDetectedSubscriptions(subscriptions);
      setSelectedSubscriptions(new Set(subscriptions.map((_, i) => i)));
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const toggleSelection = (index) => {
    const newSelected = new Set(selectedSubscriptions);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedSubscriptions(newSelected);
  };

  const toggleAll = () => {
    if (selectedSubscriptions.size === detectedSubscriptions.length) {
      setSelectedSubscriptions(new Set());
    } else {
      setSelectedSubscriptions(new Set(detectedSubscriptions.map((_, i) => i)));
    }
  };

  const handleImport = () => {
    const toImport = detectedSubscriptions
      .filter((_, i) => selectedSubscriptions.has(i))
      .map(sub => ({
        ...sub,
        // Ensure all required fields are present
        currency: sub.currency || 'USD',
        notes: sub.notes || ''
      }));

    if (toImport.length === 0) {
      setError('Please select at least one subscription to import');
      return;
    }

    addSubscriptions(toImport);
    awardAction('statement_imported');
    markImported();
    onImportComplete?.(toImport.length);
    onClose();
  };

  const reset = () => {
    setFile(null);
    setDetectedSubscriptions([]);
    setSelectedSubscriptions(new Set());
    setError(null);
  };

  if (loading) {
    return (
      <div className="bank-import">
        <LoadingSpinner text="Analyzing your bank statement..." size="large" />
      </div>
    );
  }

  if (detectedSubscriptions.length > 0) {
    return (
      <div className="bank-import">
        <div className="import-results">
          <div className="results-header">
            <div className="results-info">
              <CheckCircle className="success-icon" size={24} />
              <div>
                <h3>Subscriptions Detected</h3>
                <p>Found {detectedSubscriptions.length} recurring charges in your statement</p>
              </div>
            </div>
            <Button variant="secondary" onClick={reset}>
              <X size={16} />
              Start Over
            </Button>
          </div>

          <div className="select-all-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedSubscriptions.size === detectedSubscriptions.length}
                onChange={toggleAll}
              />
              <span>Select All ({selectedSubscriptions.size} selected)</span>
            </label>
          </div>

          <div className="detected-list">
            {detectedSubscriptions.map((sub, index) => (
              <div
                key={index}
                className={`detected-item ${selectedSubscriptions.has(index) ? 'selected' : ''}`}
                onClick={() => toggleSelection(index)}
              >
                <input
                  type="checkbox"
                  checked={selectedSubscriptions.has(index)}
                  onChange={() => toggleSelection(index)}
                />
                <div className="item-details">
                  <div className="item-header">
                    <span className="item-name">{sub.name}</span>
                    <span className="item-amount">${sub.amount.toFixed(2)}/{sub.billingCycle}</span>
                  </div>
                  <div className="item-meta">
                    <span className="item-category">{sub.category}</span>
                    <span className="item-confidence">
                      Confidence: {sub.confidence}%
                    </span>
                  </div>
                  {sub.notes && <p className="item-notes">{sub.notes}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="import-actions">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleImport}
              disabled={selectedSubscriptions.size === 0}
            >
              Import {selectedSubscriptions.size} Subscription{selectedSubscriptions.size !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bank-import">
      <div className="upload-area">
        <div
          className={`drop-zone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            accept=".csv,.pdf"
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          <label htmlFor="file-upload" className="upload-label">
            <Upload size={48} className="upload-icon" />
            <div className="upload-text">
              <p>Drag and drop your bank statement here</p>
              <p className="upload-subtext">or click to browse</p>
            </div>
            <p className="upload-formats">Supports CSV and PDF files</p>
          </label>
        </div>

        {file && (
          <div className="file-info">
            <FileText size={20} />
            <span>{file.name}</span>
            <button onClick={reset} className="file-remove">
              <X size={16} />
            </button>
          </div>
        )}

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="upload-tips">
          <h4>Tips for best results:</h4>
          <ul>
            <li>Export at least 3 months of transaction history</li>
            <li>Ensure the file includes date, description, and amount columns</li>
            <li>CSV files work best - PDF parsing is experimental</li>
          </ul>
        </div>
      </div>

      <div className="import-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default BankImport;
