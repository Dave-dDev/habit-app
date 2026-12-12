import React, { useState } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { getCancellationInstructions } from '../../data/cancellationInstructions';
import Button from '../shared/Button';
import { ExternalLink, Phone, Mail, Copy, Check, Send } from 'lucide-react';
import './CancellationAssistant.css';

const CancellationAssistant = ({ onClose }) => {
  const { subscriptions } = useSubscriptions();
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [copied, setCopied] = useState(false);

  const instructions = selectedSubscription 
    ? getCancellationInstructions(selectedSubscription.name)
    : null;

  const handleSendEmail = () => {
    if (!instructions?.emailTemplate) return;
    
    const subject = encodeURIComponent(instructions.emailTemplate.subject);
    const body = encodeURIComponent(instructions.emailTemplate.body
      .replace('[your email]', 'your@email.com')
      .replace('[your username]', 'your_username')
      .replace('[your plan]', 'Plan Name')
      .replace('[Service Name]', selectedSubscription?.name || 'Service')
      .replace('[your name]', 'Your Name')
      .replace('[your PSN ID]', 'PSN_ID')
      .replace('[Sign-in ID]', 'email@example.com')
      .replace('[your gamertag]', 'Gamertag'));
    
    window.location.href = `mailto:support@example.com?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = () => {
    if (!instructions?.emailTemplate) return;
    
    const emailBody = instructions.emailTemplate.body
      .replace('[your email]', 'your@email.com')
      .replace('[your username]', 'your_username')
      .replace('[your plan]', 'Plan Name')
      .replace('[Service Name]', selectedSubscription?.name || 'Service')
      .replace('[your name]', 'Your Name')
      .replace('[your PSN ID]', 'PSN_ID')
      .replace('[Sign-in ID]', 'email@example.com')
      .replace('[your gamertag]', 'Gamertag');
    
    navigator.clipboard.writeText(emailBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDirectCancel = () => {
    if (selectedSubscription?.cancellationInstructions?.url) {
      window.open(selectedSubscription.cancellationInstructions.url, '_blank');
    }
  };

  const activeSubscriptions = subscriptions.filter(s => s.status === 'active');

  return (
    <div className="cancellation-assistant">
      {!selectedSubscription ? (
        <div className="service-selector">
          <h2>Select a Subscription</h2>
          <p>Choose a subscription to view cancellation instructions</p>
          
          {activeSubscriptions.length === 0 ? (
            <div className="no-subscriptions">
              <p>No active subscriptions to cancel.</p>
            </div>
          ) : (
            <div className="subscription-list">
              {activeSubscriptions.map(sub => (
                <button
                  key={sub.id}
                  className="subscription-option"
                  onClick={() => setSelectedSubscription(sub)}
                >
                  <div className="option-name">{sub.name}</div>
                  <div className="option-amount">${sub.amount.toFixed(2)}/{sub.billingCycle}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="cancellation-instructions">
          <div className="instructions-header">
            <button 
              className="back-button"
              onClick={() => setSelectedSubscription(null)}
            >
              ← Back
            </button>
            <h2>{selectedSubscription.name}</h2>
            <div className="header-actions">
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            {selectedSubscription.cancellationInstructions?.url && (
              <Button 
                variant="primary" 
                icon={<ExternalLink size={18} />}
                onClick={handleDirectCancel}
              >
                Go to Cancellation Page
              </Button>
            )}
            {instructions?.emailTemplate && (
              <Button 
                variant="secondary"
                icon={<Send size={18} />}
                onClick={handleSendEmail}
              >
                Send Cancellation Email
              </Button>
            )}
          </div>

          {instructions && (
            <div className="instructions-content">
              <div className="instructions-section">
                <h3>Step-by-Step Instructions</h3>
                <ol className="steps-list">
                  {instructions.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              {instructions.notes && (
                <div className="instructions-section note-section">
                  <h3>Important Note</h3>
                  <p>{instructions.notes}</p>
                </div>
              )}

              <div className="instructions-section">
                <h3>Contact Options</h3>
                <div className="contact-options">
                  {instructions.emailTemplate && (
                    <div className="contact-option">
                      <Mail size={20} />
                      <div className="contact-details">
                        <h4>Email Template</h4>
                        <p>Copy this email template and send to customer support:</p>
                        <div className="email-template">
                          <p><strong>Subject:</strong> {instructions.emailTemplate.subject}</p>
                          <pre>{instructions.emailTemplate.body}</pre>
                        </div>
                        <div className="email-actions">
                          <Button
                            variant="secondary"
                            size="small"
                            icon={copied ? <Check size={16} /> : <Copy size={16} />}
                            onClick={handleCopyEmail}
                          >
                            {copied ? 'Copied!' : 'Copy Email'}
                          </Button>
                          <Button
                            variant="primary"
                            size="small"
                            icon={<Send size={16} />}
                            onClick={handleSendEmail}
                          >
                            Open Email Client
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedSubscription.cancellationInstructions?.url && (
                    <div className="contact-option">
                      <ExternalLink size={20} />
                      <div className="contact-details">
                        <h4>Account Settings</h4>
                        <p>Go directly to the cancellation page:</p>
                        <a
                          href={selectedSubscription.cancellationInstructions.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="external-link"
                        >
                          {selectedSubscription.cancellationInstructions.url}
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  )}

                  {selectedSubscription.cancellationInstructions?.phone && (
                    <div className="contact-option">
                      <Phone size={20} />
                      <div className="contact-details">
                        <h4>Phone Support</h4>
                        <p>Call customer support:</p>
                        <a 
                          href={`tel:${selectedSubscription.cancellationInstructions.phone}`}
                          className="phone-link"
                        >
                          {selectedSubscription.cancellationInstructions.phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {!instructions && (
            <div className="no-instructions">
              <h3>No Specific Instructions Available</h3>
              <p>We don't have specific cancellation instructions for this service yet.</p>
              <div className="generic-instructions">
                <h4>General Steps:</h4>
                <ol>
                  <li>Log in to the service's website or app</li>
                  <li>Navigate to Account Settings or Subscription/Billing page</li>
                  <li>Look for "Cancel Subscription", "Manage Plan", or similar option</li>
                  <li>Follow the cancellation prompts</li>
                  <li>If you cannot find the option, contact customer support</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CancellationAssistant;
