import React, { useState } from 'react';

/**
 * Blockchain Audit & Verifiability Panel
 * Purpose: Cryptographic proof of compliance - "Don't ask for trust — show proof"
 * Primary Users: Regulators, External Auditors, Legal Teams
 * Design Principle: Immutable evidence and cryptographic verification
 */

const BlockchainAuditPanel = () => {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [exportType, setExportType] = useState('evidence-pack');

  // Mock blockchain data
  const auditLedger = [
    {
      blockHeight: 1247892,
      timestamp: new Date('2024-01-22T14:30:00'),
      transactionHash: '0x7d5a99f603f231d53a4f39d1521f98d2e8bb2e4d',
      eventType: 'model_inference',
      modelId: 'chatbot-v3.2',
      inputHash: '0x9f86d081884c7d659a2feaa0c55ad015',
      outputHash: '0x4e1243bd22c66e76c2ba9eddc1f91394',
      riskScore: 23,
      biasScore: 15,
      confidenceScore: 96.4,
      userId: 'usr_7a8b9c0d',
      jurisdiction: 'EU',
      complianceFlags: ['GDPR_COMPLIANT', 'EU_AI_ACT_COMPLIANT'],
      gasUsed: '0.00012 ETH',
      verified: true
    },
    {
      blockHeight: 1247891,
      timestamp: new Date('2024-01-22T14:29:45'),
      transactionHash: '0x3e1f59dd40e0d6b6c9f8b7a2c0a8e5d1',
      eventType: 'bias_detection',
      modelId: 'credit-scorer-v2.4',
      inputHash: '0xc4ca4238a0b923820dcc509a6f75849b',
      outputHash: '0x0cc175b9c0f1b6a831c399e269772661',
      riskScore: 67,
      biasScore: 45,
      confidenceScore: 78.9,
      userId: 'usr_1a2b3c4d',
      jurisdiction: 'US',
      complianceFlags: ['BIAS_DETECTED', 'REVIEW_REQUIRED'],
      gasUsed: '0.00008 ETH',
      verified: true
    },
    {
      blockHeight: 1247890,
      timestamp: new Date('2024-01-22T14:29:30'),
      transactionHash: '0x1c2e9b4f7a8d3c6e5f0a7b9c2d4e6f8a',
      eventType: 'policy_enforcement',
      modelId: 'content-generator-v4.0',
      inputHash: '0xe258d248fda94c63753607f7c4494ee0',
      outputHash: '0x3b7a57e4932e0b4e0b7a5a8f8c9d2e3f',
      riskScore: 89,
      biasScore: 12,
      confidenceScore: 45.2,
      userId: 'usr_9x8y7z6w',
      jurisdiction: 'Global',
      complianceFlags: ['HALLUCINATION_DETECTED', 'OUTPUT_BLOCKED'],
      gasUsed: '0.00015 ETH',
      verified: true
    },
    {
      blockHeight: 1247889,
      timestamp: new Date('2024-01-22T14:29:15'),
      transactionHash: '0x2d4f8a9b5c7e1f3a6b8d0e2f4a7c9b5d',
      eventType: 'training_validation',
      modelId: 'medical-content-gen-v1.3',
      inputHash: '0xb1946ac92492d2347c6235b4d2611184',
      outputHash: '0x5feceb66ffc86f38d952786c6d696c79',
      riskScore: 8,
      biasScore: 3,
      confidenceScore: 99.1,
      userId: 'sys_training',
      jurisdiction: 'Global',
      complianceFlags: ['TRAINING_COMPLETE', 'VALIDATION_PASSED'],
      gasUsed: '0.00020 ETH',
      verified: true
    }
  ];

  const chainMetrics = {
    totalTransactions: 1247892,
    dailyTransactions: 8456,
    totalGasUsed: '47.892 ETH',
    averageBlockTime: '2.1s',
    networkUptime: '99.98%',
    consensusNodes: 24,
    validationLatency: '0.8s'
  };

  const evidencePacks = [
    {
      id: 'EP-2024-001',
      title: 'GDPR Compliance Evidence Package',
      jurisdiction: 'EU',
      dateRange: 'Jan 1-22, 2024',
      transactions: 24567,
      size: '2.3 GB',
      format: 'JSON + PDF Report',
      status: 'ready'
    },
    {
      id: 'EP-2024-002', 
      title: 'Bias Audit Trail - Q1 2024',
      jurisdiction: 'US',
      dateRange: 'Jan 1-Mar 31, 2024',
      transactions: 15234,
      size: '1.8 GB',
      format: 'CSV + Merkle Proofs',
      status: 'generating'
    },
    {
      id: 'EP-2024-003',
      title: 'Model Training Evidence',
      jurisdiction: 'Global',
      dateRange: 'Dec 2023 - Jan 2024',
      transactions: 8901,
      size: '4.7 GB',
      format: 'Binary + Blockchain Proofs',
      status: 'ready'
    }
  ];

  const getEventTypeClass = (eventType) => {
    switch (eventType) {
      case 'model_inference': return 'status-compliant';
      case 'bias_detection': return 'status-warning';
      case 'policy_enforcement': return 'status-critical';
      case 'training_validation': return 'status-compliant';
      default: return 'status-compliant';
    }
  };

  const getRiskScoreClass = (score) => {
    if (score >= 50) return 'risk-score-high';
    if (score >= 25) return 'risk-score-medium';
    return 'risk-score-low';
  };

  const handleVerifyTransaction = async (txHash) => {
    setVerificationStatus('verifying');
    
    // Simulate blockchain verification
    setTimeout(() => {
      setVerificationStatus('verified');
      setTimeout(() => setVerificationStatus(null), 3000);
    }, 2000);
  };

  const formatHash = (hash) => {
    return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'ready': return 'status-compliant';
      case 'generating': return 'status-warning';
      case 'error': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Blockchain Audit & Verification</h1>
          <p className="text-body-small mt-2">
            Immutable audit trail with cryptographic proof of compliance
          </p>
        </div>
        
        <div className="flex gap-4">
          <select 
            value={exportType} 
            onChange={(e) => setExportType(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="evidence-pack">Evidence Package</option>
            <option value="merkle-proof">Merkle Proof</option>
            <option value="full-chain">Full Chain Export</option>
            <option value="compliance-report">Compliance Report</option>
          </select>
          
          <button className="btn btn-primary">Generate Evidence Pack</button>
          <button className="btn btn-secondary">Verify Chain Integrity</button>
        </div>
      </div>

      {/* Blockchain Network Status */}
      <div className="card mb-8">
        <div className="card-header">
          <h3 className="card-title">Blockchain Network Status</h3>
          <p className="card-description">Real-time network health and consensus metrics</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-4)' }}>
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--color-electric-indigo)' }}>
              {chainMetrics.totalTransactions.toLocaleString()}
            </div>
            <div className="metric-label">Total Transactions</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">
              {chainMetrics.dailyTransactions.toLocaleString()}
            </div>
            <div className="metric-label">Daily Transactions</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">
              {chainMetrics.averageBlockTime}
            </div>
            <div className="metric-label">Avg Block Time</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value" style={{ color: 'var(--color-compliant-green)' }}>
              {chainMetrics.networkUptime}
            </div>
            <div className="metric-label">Network Uptime</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">
              {chainMetrics.consensusNodes}
            </div>
            <div className="metric-label">Consensus Nodes</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">
              {chainMetrics.validationLatency}
            </div>
            <div className="metric-label">Validation Speed</div>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        {/* Immutable Audit Ledger */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Immutable Audit Ledger</h3>
            <p className="card-description">Cryptographically secured transaction history</p>
          </div>
          
          <div className="space-y-4">
            {auditLedger.map((transaction) => (
              <div key={transaction.transactionHash} 
                   className="p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                   style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
                   onClick={() => setSelectedTransaction(transaction)}>
                
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`status-indicator ${getEventTypeClass(transaction.eventType)}`}>
                      {transaction.eventType.replace('_', ' ')}
                    </div>
                    <div>
                      <div className="text-body font-weight-medium">Block #{transaction.blockHeight}</div>
                      <div className="text-body-small text-mono">{formatHash(transaction.transactionHash)}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-body-small">{transaction.timestamp.toLocaleString()}</div>
                    {transaction.verified && (
                      <div className="status-indicator status-compliant mt-1">Verified</div>
                    )}
                  </div>
                </div>
                
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'var(--space-3)' }}>
                  <div>
                    <div className="text-caption">Model</div>
                    <div className="text-body-small text-mono">{transaction.modelId}</div>
                  </div>
                  <div>
                    <div className="text-caption">Risk Score</div>
                    <div className={`text-body font-weight-medium ${getRiskScoreClass(transaction.riskScore)}`}>
                      {transaction.riskScore}
                    </div>
                  </div>
                  <div>
                    <div className="text-caption">Confidence</div>
                    <div className="text-body font-weight-medium">{transaction.confidenceScore}%</div>
                  </div>
                  <div>
                    <div className="text-caption">Jurisdiction</div>
                    <div className="text-body-small">{transaction.jurisdiction}</div>
                  </div>
                  <div>
                    <div className="text-caption">Gas Used</div>
                    <div className="text-body-small text-mono">{transaction.gasUsed}</div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-3">
                  {transaction.complianceFlags.map((flag, index) => (
                    <span key={index} className={`status-indicator ${flag.includes('DETECTED') || flag.includes('BLOCKED') ? 'status-critical' : 'status-compliant'}`}
                          style={{ fontSize: 'var(--text-xs)', padding: 'var(--space-1) var(--space-2)' }}>
                      {flag.replace('_', ' ')}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-3">
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleVerifyTransaction(transaction.transactionHash);
                    }}
                  >
                    {verificationStatus === 'verifying' ? 'Verifying...' : 'Verify on Chain'}
                  </button>
                  <button className="btn btn-secondary btn-sm">Export Proof</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Chain of Custody */}
          {selectedTransaction && (
            <div className="card">
              <div className="card-header">
                <h4 className="card-title">Chain of Custody</h4>
                <p className="card-description">Transaction Details</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-caption">Transaction Hash</div>
                  <div className="text-body-small text-mono mt-1 break-all">
                    {selectedTransaction.transactionHash}
                  </div>
                </div>
                
                <div>
                  <div className="text-caption">Input Hash (SHA-256)</div>
                  <div className="text-body-small text-mono mt-1 break-all">
                    {selectedTransaction.inputHash}
                  </div>
                </div>
                
                <div>
                  <div className="text-caption">Output Hash (SHA-256)</div>
                  <div className="text-body-small text-mono mt-1 break-all">
                    {selectedTransaction.outputHash}
                  </div>
                </div>
                
                <div>
                  <div className="text-caption">User ID (Anonymized)</div>
                  <div className="text-body-small text-mono mt-1">
                    {selectedTransaction.userId}
                  </div>
                </div>
                
                <div>
                  <div className="text-caption">Block Confirmation</div>
                  <div className="text-body-small mt-1">
                    Confirmed in block #{selectedTransaction.blockHeight}
                  </div>
                </div>
              </div>
              
              <button className="btn btn-primary w-full mt-4">Download Merkle Proof</button>
            </div>
          )}

          {/* Verification Status */}
          {verificationStatus && (
            <div className="card">
              <div className="card-header">
                <h4 className="card-title">Verification Status</h4>
              </div>
              
              <div className="text-center p-4">
                {verificationStatus === 'verifying' ? (
                  <div>
                    <div className="text-body">Verifying transaction on blockchain...</div>
                    <div className="mt-3 p-3 rounded" style={{ background: 'var(--color-warning-amber)', color: 'white' }}>
                      Checking consensus across {chainMetrics.consensusNodes} nodes
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-2xl mb-2">✅</div>
                    <div className="text-body font-weight-medium mb-2">Transaction Verified</div>
                    <div className="text-body-small">
                      Confirmed by {chainMetrics.consensusNodes}/{chainMetrics.consensusNodes} nodes
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Verification */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Quick Verification</h4>
              <p className="card-description">Verify any transaction hash</p>
            </div>
            
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Enter transaction hash..."
                className="w-full p-3 border rounded"
                style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
              />
              <button className="btn btn-primary w-full">Verify Transaction</button>
              <button className="btn btn-secondary w-full">Check Block Integrity</button>
            </div>
          </div>

          {/* Network Health */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Network Health</h4>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-body">Consensus Health</span>
                <span className="status-indicator status-compliant">Healthy</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Fork Detection</span>
                <span className="status-indicator status-compliant">None</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Network Latency</span>
                <span className="text-body font-weight-medium">47ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Last Block</span>
                <span className="text-body-small">2.1s ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Evidence Packages */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Regulator-Ready Evidence Packages</h3>
          <p className="card-description">Pre-packaged compliance evidence with cryptographic proofs</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-4)' }}>
          {evidencePacks.map((pack) => (
            <div key={pack.id} className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-body font-weight-medium">{pack.title}</div>
                  <div className="text-body-small text-mono mt-1">{pack.id}</div>
                </div>
                <div className={`status-indicator ${getStatusClass(pack.status)}`}>
                  {pack.status}
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-body-small">Jurisdiction</span>
                  <span className="text-body-small font-weight-medium">{pack.jurisdiction}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body-small">Date Range</span>
                  <span className="text-body-small font-weight-medium">{pack.dateRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body-small">Transactions</span>
                  <span className="text-body-small font-weight-medium">{pack.transactions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body-small">Package Size</span>
                  <span className="text-body-small font-weight-medium">{pack.size}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-body-small">Format</span>
                  <span className="text-body-small font-weight-medium">{pack.format}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                {pack.status === 'ready' ? (
                  <>
                    <button className="btn btn-primary btn-sm flex-1">Download</button>
                    <button className="btn btn-secondary btn-sm">Verify Integrity</button>
                  </>
                ) : (
                  <button className="btn btn-secondary btn-sm flex-1" disabled>
                    Generating... {Math.floor(Math.random() * 100)}%
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-3 mt-6">
          <button className="btn btn-primary">Create Custom Evidence Pack</button>
          <button className="btn btn-secondary">Schedule Automated Export</button>
          <button className="btn btn-secondary">API Documentation</button>
        </div>
      </div>
    </div>
  );
};

export default BlockchainAuditPanel;