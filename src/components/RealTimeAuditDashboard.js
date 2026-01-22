import React, { useState, useEffect } from 'react';

/**
 * Real-Time AI Audit Dashboard
 * Purpose: Continuous monitoring of live AI behavior and risk detection
 * Primary Users: AI Teams, Risk Teams, Compliance Teams
 * Design Principle: Evidence over opinion, numbers over narratives
 */

const RealTimeAuditDashboard = () => {
  const [selectedModel, setSelectedModel] = useState('all');
  const [timeWindow, setTimeWindow] = useState('1h');
  const [alertLevel, setAlertLevel] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Mock real-time data
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setCurrentTime(new Date());
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const liveMetrics = {
    activeModels: 24,
    requestsPerSecond: 847,
    averageLatency: 145,
    anomaliesDetected: 3,
    confidenceScore: 94.2,
    uptime: 99.97
  };

  const modelActivity = [
    {
      modelId: 'chatbot-v3.2',
      endpoint: '/api/chat/completion',
      status: 'active',
      rps: 245,
      latency: 120,
      confidence: 96.4,
      lastAlert: null
    },
    {
      modelId: 'document-classifier-v2.1',
      endpoint: '/api/classify/document',
      status: 'active',
      rps: 89,
      latency: 67,
      confidence: 98.1,
      lastAlert: null
    },
    {
      modelId: 'sentiment-analyzer-v1.8',
      endpoint: '/api/sentiment/analyze',
      status: 'warning',
      rps: 156,
      latency: 234,
      confidence: 87.3,
      lastAlert: '2 min ago'
    },
    {
      modelId: 'content-generator-v4.0',
      endpoint: '/api/generate/content',
      status: 'critical',
      rps: 34,
      latency: 456,
      confidence: 73.2,
      lastAlert: '30 sec ago'
    }
  ];

  const liveAnomalies = [
    {
      timestamp: new Date(Date.now() - 30000),
      modelId: 'content-generator-v4.0',
      type: 'hallucination',
      severity: 'high',
      description: 'Generated content contains unverified medical claims',
      confidence: 91.7,
      impactedRequests: 12,
      actionTaken: 'Auto-blocked'
    },
    {
      timestamp: new Date(Date.now() - 120000),
      modelId: 'sentiment-analyzer-v1.8',
      type: 'bias',
      severity: 'medium',
      description: 'Consistent negative bias against certain demographics',
      confidence: 87.3,
      impactedRequests: 45,
      actionTaken: 'Flagged for review'
    },
    {
      timestamp: new Date(Date.now() - 300000),
      modelId: 'chatbot-v3.2',
      type: 'data_exposure',
      severity: 'critical',
      description: 'PII detected in model response',
      confidence: 94.1,
      impactedRequests: 3,
      actionTaken: 'Response redacted'
    }
  ];

  const riskScores = [
    { model: 'chatbot-v3.2', bias: 15, hallucination: 8, privacy: 12, overall: 23 },
    { model: 'document-classifier-v2.1', bias: 5, hallucination: 3, privacy: 4, overall: 8 },
    { model: 'sentiment-analyzer-v1.8', bias: 34, hallucination: 12, privacy: 8, overall: 42 },
    { model: 'content-generator-v4.0', bias: 28, hallucination: 67, privacy: 23, overall: 73 }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-compliant';
      case 'warning': return 'status-warning';
      case 'critical': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'high': return 'status-critical';
      case 'medium': return 'status-warning';
      case 'low': return 'status-compliant';
      default: return 'status-compliant';
    }
  };

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString();
  };

  const getTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    if (minutes > 0) return `${minutes}m ${seconds}s ago`;
    return `${seconds}s ago`;
  };

  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Real-Time AI Audit Dashboard</h1>
          <p className="text-body-small mt-2">
            Live monitoring • Last updated: {formatTimestamp(currentTime)}
            <span className={`ml-4 ${autoRefresh ? 'status-compliant' : 'status-warning'}`}>
              {autoRefresh ? '● Live' : '● Paused'}
            </span>
          </p>
        </div>
        
        <div className="flex gap-4">
          <select 
            value={selectedModel} 
            onChange={(e) => setSelectedModel(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="all">All Models</option>
            <option value="chatbot-v3.2">ChatBot v3.2</option>
            <option value="document-classifier-v2.1">Document Classifier v2.1</option>
            <option value="sentiment-analyzer-v1.8">Sentiment Analyzer v1.8</option>
            <option value="content-generator-v4.0">Content Generator v4.0</option>
          </select>
          
          <select 
            value={timeWindow} 
            onChange={(e) => setTimeWindow(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="5m">Last 5 minutes</option>
            <option value="1h">Last hour</option>
            <option value="24h">Last 24 hours</option>
          </select>
          
          <button 
            className={`btn ${autoRefresh ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? 'Pause' : 'Resume'} Live Updates
          </button>
        </div>
      </div>

      {/* Live Metrics Overview */}
      <div className="grid mb-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--color-electric-indigo)' }}>{liveMetrics.activeModels}</div>
          <div className="metric-label">Active Models</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{liveMetrics.requestsPerSecond.toLocaleString()}</div>
          <div className="metric-label">Requests/sec</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{liveMetrics.averageLatency}ms</div>
          <div className="metric-label">Avg Latency</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value" style={{ color: liveMetrics.anomaliesDetected > 0 ? 'var(--color-critical-red)' : 'var(--color-compliant-green)' }}>
            {liveMetrics.anomaliesDetected}
          </div>
          <div className="metric-label">Active Anomalies</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{liveMetrics.confidenceScore}%</div>
          <div className="metric-label">Avg Confidence</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--color-compliant-green)' }}>{liveMetrics.uptime}%</div>
          <div className="metric-label">Uptime</div>
        </div>
      </div>

      {/* Live Model Activity */}
      <div className="card mb-8">
        <div className="card-header">
          <h3 className="card-title">Live Model Activity Stream</h3>
          <p className="card-description">Real-time monitoring of all AI endpoints and models</p>
        </div>
        
        <div className="space-y-3">
          {modelActivity.map((model, index) => (
            <div key={index} className="flex items-center justify-between p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
              <div className="flex items-center gap-4">
                <div className={`status-indicator ${getStatusClass(model.status)}`}>
                  {model.status}
                </div>
                <div>
                  <div className="text-body font-weight-medium">{model.modelId}</div>
                  <div className="text-body-small text-mono">{model.endpoint}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-body font-weight-medium">{model.rps}</div>
                  <div className="text-caption">RPS</div>
                </div>
                <div className="text-center">
                  <div className="text-body font-weight-medium">{model.latency}ms</div>
                  <div className="text-caption">Latency</div>
                </div>
                <div className="text-center">
                  <div className="text-body font-weight-medium">{model.confidence}%</div>
                  <div className="text-caption">Confidence</div>
                </div>
                <div className="text-center min-w-24">
                  {model.lastAlert ? (
                    <div className="text-body-small" style={{ color: 'var(--color-critical-red)' }}>
                      {model.lastAlert}
                    </div>
                  ) : (
                    <div className="text-body-small" style={{ color: 'var(--color-compliant-green)' }}>
                      No alerts
                    </div>
                  )}
                </div>
                <button className="btn btn-secondary btn-sm">Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Live Anomalies */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Live Anomaly Detection</h3>
            <p className="card-description">Real-time flagged incidents requiring attention</p>
          </div>
          
          <div className="space-y-4">
            {liveAnomalies.map((anomaly, index) => (
              <div key={index} className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`status-indicator ${getSeverityClass(anomaly.severity)}`}>
                      {anomaly.severity}
                    </div>
                    <div>
                      <div className="text-body font-weight-medium capitalize">{anomaly.type.replace('_', ' ')}</div>
                      <div className="text-body-small">{anomaly.modelId}</div>
                    </div>
                  </div>
                  <div className="text-body-small">{getTimeAgo(anomaly.timestamp)}</div>
                </div>
                
                <div className="text-body-small mb-3">{anomaly.description}</div>
                
                <div className="flex justify-between items-center">
                  <div className="flex gap-4">
                    <span className="text-body-small">Confidence: <strong>{anomaly.confidence}%</strong></span>
                    <span className="text-body-small">Impact: <strong>{anomaly.impactedRequests} requests</strong></span>
                  </div>
                  <div className="text-body-small" style={{ color: 'var(--color-electric-indigo)' }}>
                    {anomaly.actionTaken}
                  </div>
                </div>
                
                <div className="flex gap-2 mt-3">
                  <button className="btn btn-primary btn-sm">Investigate</button>
                  <button className="btn btn-secondary btn-sm">Acknowledge</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Scores by Model */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Current Risk Scores</h3>
            <p className="card-description">Quantified risk assessment per model</p>
          </div>
          
          <div className="space-y-4">
            {riskScores.map((model, index) => (
              <div key={index} className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                <div className="flex justify-between items-center mb-3">
                  <div className="text-body font-weight-medium">{model.model}</div>
                  <div className={`text-xl font-weight-bold ${model.overall >= 50 ? 'risk-score-high' : model.overall >= 25 ? 'risk-score-medium' : 'risk-score-low'}`}>
                    {model.overall}
                  </div>
                </div>
                
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
                  <div>
                    <div className="text-caption">Bias Risk</div>
                    <div className="text-body font-weight-medium">{model.bias}</div>
                  </div>
                  <div>
                    <div className="text-caption">Hallucination</div>
                    <div className="text-body font-weight-medium">{model.hallucination}</div>
                  </div>
                  <div>
                    <div className="text-caption">Privacy</div>
                    <div className="text-body font-weight-medium">{model.privacy}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explainability View */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Explainability Analysis</h3>
          <p className="card-description">SHAP/LIME explanations for flagged decisions</p>
        </div>
        
        <div className="text-center p-8" style={{ background: 'var(--color-soft-white)', borderRadius: 'var(--radius-lg)' }}>
          <div className="text-body" style={{ color: 'var(--text-secondary)' }}>
            Interactive explanation visualization
            <br />
            (SHAP/LIME component integration placeholder)
            <br />
            <button className="btn btn-primary mt-4">Load Latest Explanation</button>
          </div>
        </div>
      </div>

      {/* Thresholds & Configuration */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Alert Thresholds & Configuration</h3>
          <p className="card-description">Configure automated monitoring parameters</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
          <div>
            <h4 className="text-heading-3 mb-4">Bias Detection</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">Warning Threshold</span>
                <span className="text-body font-weight-medium">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Critical Threshold</span>
                <span className="text-body font-weight-medium">50%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Auto-block</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-heading-3 mb-4">Performance Monitoring</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">Confidence Threshold</span>
                <span className="text-body font-weight-medium">85%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Latency Alert</span>
                <span className="text-body font-weight-medium">500ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Error Rate Alert</span>
                <span className="text-body font-weight-medium">2%</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-heading-3 mb-4">Privacy Protection</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">PII Detection</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Auto-redaction</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Data Retention</span>
                <span className="text-body font-weight-medium">30 days</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <button className="btn btn-primary">Update Thresholds</button>
          <button className="btn btn-secondary">Reset to Defaults</button>
          <button className="btn btn-secondary">Export Configuration</button>
        </div>
      </div>
    </div>
  );
};

export default RealTimeAuditDashboard;