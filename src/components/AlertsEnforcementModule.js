import React, { useState } from 'react';

/**
 * Alerts, Enforcement & Automation
 * Purpose: Act, not just observe - Real-time response and automated enforcement
 * Primary Users: Operations Teams, Risk Managers, Compliance Officers
 * Design Principle: Ethics with teeth - automated response capabilities
 */

const AlertsEnforcementModule = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [alertFilter, setAlertFilter] = useState('all');
  const [automationEnabled, setAutomationEnabled] = useState(true);

  const activeAlerts = [
    {
      id: 'ALR-001',
      timestamp: new Date('2024-01-22T14:35:00'),
      severity: 'critical',
      type: 'bias_detection',
      title: 'High bias detected in credit scoring model',
      model: 'credit-scorer-v2.4',
      description: 'Gender bias score exceeded threshold (45% vs 20% limit)',
      status: 'active',
      autoAction: 'Model temporarily disabled',
      slaRemaining: '15 minutes',
      assignedTo: 'Risk Team',
      affectedUsers: 127,
      potentialImpact: 'High - Legal compliance risk'
    },
    {
      id: 'ALR-002',
      timestamp: new Date('2024-01-22T14:30:00'),
      severity: 'high',
      type: 'data_leakage',
      title: 'PII detected in model output',
      model: 'chatbot-v3.2',
      description: 'Customer SSN detected in chatbot response',
      status: 'investigating',
      autoAction: 'Response redacted and user notified',
      slaRemaining: '45 minutes',
      assignedTo: 'Data Protection Team',
      affectedUsers: 3,
      potentialImpact: 'Critical - GDPR violation potential'
    },
    {
      id: 'ALR-003',
      timestamp: new Date('2024-01-22T14:25:00'),
      severity: 'medium',
      type: 'performance_degradation',
      title: 'Model confidence below threshold',
      model: 'content-generator-v4.0',
      description: 'Average confidence dropped to 73% (threshold: 85%)',
      status: 'acknowledged',
      autoAction: 'Flagged for human review',
      slaRemaining: '2 hours',
      assignedTo: 'ML Engineering',
      affectedUsers: 245,
      potentialImpact: 'Medium - Quality degradation'
    },
    {
      id: 'ALR-004',
      timestamp: new Date('2024-01-22T14:20:00'),
      severity: 'low',
      type: 'unusual_pattern',
      title: 'Unusual traffic pattern detected',
      model: 'sentiment-analyzer-v1.8',
      description: 'Request volume 300% above baseline',
      status: 'monitoring',
      autoAction: 'Rate limiting applied',
      slaRemaining: '4 hours',
      assignedTo: 'Operations Team',
      affectedUsers: 0,
      potentialImpact: 'Low - Performance monitoring'
    }
  ];

  const enforcementActions = [
    {
      id: 'ENF-001',
      timestamp: new Date('2024-01-22T14:31:00'),
      action: 'Model Shutdown',
      model: 'credit-scorer-v2.4',
      trigger: 'Bias threshold exceeded (45%)',
      status: 'executed',
      duration: '4 minutes',
      impact: 'Prevented 127 potentially biased decisions'
    },
    {
      id: 'ENF-002',
      timestamp: new Date('2024-01-22T14:30:15'),
      action: 'Output Redaction',
      model: 'chatbot-v3.2',
      trigger: 'PII detection (SSN)',
      status: 'executed',
      duration: '0.2 seconds',
      impact: 'Protected 1 user PII exposure'
    },
    {
      id: 'ENF-003',
      timestamp: new Date('2024-01-22T14:26:00'),
      action: 'Human Review Required',
      model: 'content-generator-v4.0',
      trigger: 'Confidence below 85%',
      status: 'pending_review',
      duration: 'N/A',
      impact: '245 outputs pending review'
    }
  ];

  const automationRules = [
    {
      id: 'RULE-001',
      name: 'High Bias Auto-Block',
      trigger: 'Bias score > 40%',
      action: 'Immediately disable model endpoint',
      enabled: true,
      lastTriggered: new Date('2024-01-22T14:31:00'),
      triggerCount: 3
    },
    {
      id: 'RULE-002',
      name: 'PII Detection Response',
      trigger: 'PII detected in output',
      action: 'Redact output + notify user + log incident',
      enabled: true,
      lastTriggered: new Date('2024-01-22T14:30:15'),
      triggerCount: 12
    },
    {
      id: 'RULE-003',
      name: 'Performance Degradation Alert',
      trigger: 'Accuracy drop > 5% OR Confidence < 85%',
      action: 'Alert engineering team + flag for review',
      enabled: true,
      lastTriggered: new Date('2024-01-22T14:26:00'),
      triggerCount: 7
    },
    {
      id: 'RULE-004',
      name: 'Data Drift Response',
      trigger: 'Data drift severity = major',
      action: 'Schedule model retraining + notify stakeholders',
      enabled: false,
      lastTriggered: new Date('2024-01-20T09:15:00'),
      triggerCount: 2
    }
  ];

  const slaMetrics = {
    averageResponseTime: '2.3 minutes',
    slaCompliance: '94.7%',
    totalIncidents: 847,
    automatedResolutions: 623,
    manualInterventions: 224,
    escalations: 15
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'critical': return 'status-critical';
      case 'high': return 'status-warning';
      case 'medium': return 'status-warning';
      case 'low': return 'status-compliant';
      default: return 'status-compliant';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-critical';
      case 'investigating': case 'acknowledged': case 'pending_review': return 'status-warning';
      case 'resolved': case 'executed': return 'status-compliant';
      case 'monitoring': return 'status-compliant';
      default: return 'status-compliant';
    }
  };

  const getTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m ago`;
  };

  const filteredAlerts = activeAlerts.filter(alert => {
    if (alertFilter === 'all') return true;
    return alert.severity === alertFilter;
  });

  return (
    <div className="container-fluid">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Alerts & Enforcement Center</h1>
          <p className="text-body-small mt-2">
            Real-time threat response and automated enforcement
            <span className={`ml-4 ${automationEnabled ? 'status-compliant' : 'status-warning'}`}>
              {automationEnabled ? '● Automation Active' : '● Manual Mode'}
            </span>
          </p>
        </div>
        
        <div className="flex gap-4">
          <select 
            value={alertFilter} 
            onChange={(e) => setAlertFilter(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          
          <button 
            className={`btn ${automationEnabled ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setAutomationEnabled(!automationEnabled)}
          >
            {automationEnabled ? 'Disable' : 'Enable'} Automation
          </button>
          
          <button className="btn btn-primary">Create Alert Rule</button>
        </div>
      </div>

      {/* SLA & Performance Metrics */}
      <div className="grid mb-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-4)' }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--color-critical-red)' }}>
            {filteredAlerts.filter(a => a.status === 'active').length}
          </div>
          <div className="metric-label">Active Alerts</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{slaMetrics.averageResponseTime}</div>
          <div className="metric-label">Avg Response Time</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--color-compliant-green)' }}>
            {slaMetrics.slaCompliance}
          </div>
          <div className="metric-label">SLA Compliance</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{slaMetrics.automatedResolutions}</div>
          <div className="metric-label">Auto Resolutions</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{slaMetrics.manualInterventions}</div>
          <div className="metric-label">Manual Actions</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value">{slaMetrics.escalations}</div>
          <div className="metric-label">Escalations</div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        {/* Active Alerts */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Active Alerts</h3>
            <p className="card-description">{filteredAlerts.length} alerts requiring attention</p>
          </div>
          
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div key={alert.id} 
                   className="p-4 cursor-pointer border rounded-lg hover:shadow-md transition-shadow"
                   style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
                   onClick={() => setSelectedAlert(alert)}>
                
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`status-indicator ${getSeverityClass(alert.severity)}`}>
                      {alert.severity}
                    </div>
                    <div>
                      <div className="text-body font-weight-medium">{alert.title}</div>
                      <div className="text-body-small">{alert.id} • {alert.model}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`status-indicator ${getStatusClass(alert.status)}`}>
                      {alert.status}
                    </div>
                    <div className="text-body-small mt-1">{getTimeAgo(alert.timestamp)}</div>
                  </div>
                </div>
                
                <div className="text-body-small mb-3">{alert.description}</div>
                
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-3)' }}>
                  <div>
                    <div className="text-caption">Auto Action</div>
                    <div className="text-body-small">{alert.autoAction}</div>
                  </div>
                  <div>
                    <div className="text-caption">SLA Remaining</div>
                    <div className="text-body-small font-weight-medium">{alert.slaRemaining}</div>
                  </div>
                  <div>
                    <div className="text-caption">Assigned To</div>
                    <div className="text-body-small">{alert.assignedTo}</div>
                  </div>
                  <div>
                    <div className="text-caption">Affected Users</div>
                    <div className="text-body-small font-weight-medium">{alert.affectedUsers.toLocaleString()}</div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-3">
                  <button className="btn btn-primary btn-sm">Acknowledge</button>
                  <button className="btn btn-secondary btn-sm">Assign</button>
                  <button className="btn btn-secondary btn-sm">Escalate</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Enforcement Actions */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Recent Enforcement</h4>
              <p className="card-description">Automated responses executed</p>
            </div>
            
            <div className="space-y-3">
              {enforcementActions.map((action) => (
                <div key={action.id} className="p-3" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-body-small font-weight-medium">{action.action}</div>
                    <div className={`status-indicator ${getStatusClass(action.status)}`}>
                      {action.status.replace('_', ' ')}
                    </div>
                  </div>
                  
                  <div className="text-body-small mb-2">{action.model}</div>
                  <div className="text-body-small mb-2">Trigger: {action.trigger}</div>
                  
                  <div className="flex justify-between">
                    <span className="text-body-small">{getTimeAgo(action.timestamp)}</span>
                    <span className="text-body-small font-weight-medium">{action.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Automation Rules */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Automation Rules</h4>
              <p className="card-description">Active enforcement policies</p>
            </div>
            
            <div className="space-y-3">
              {automationRules.map((rule) => (
                <div key={rule.id} className="p-3" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-body-small font-weight-medium">{rule.name}</div>
                    <div className={`status-indicator ${rule.enabled ? 'status-compliant' : 'status-warning'}`}>
                      {rule.enabled ? 'On' : 'Off'}
                    </div>
                  </div>
                  
                  <div className="text-body-small mb-2">Trigger: {rule.trigger}</div>
                  <div className="text-body-small mb-2">Action: {rule.action}</div>
                  
                  <div className="flex justify-between">
                    <span className="text-body-small">Triggered: {rule.triggerCount}x</span>
                    <span className="text-body-small">{getTimeAgo(rule.lastTriggered)}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn btn-secondary w-full mt-3">Manage Rules</button>
          </div>

          {/* Integration Status */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Alert Integrations</h4>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-body">Slack Notifications</span>
                <span className="status-indicator status-compliant">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Email Alerts</span>
                <span className="status-indicator status-compliant">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">SIEM Integration</span>
                <span className="status-indicator status-compliant">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">PagerDuty</span>
                <span className="status-indicator status-compliant">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Webhook Endpoints</span>
                <span className="status-indicator status-compliant">3 Active</span>
              </div>
            </div>
            
            <button className="btn btn-secondary w-full mt-3">Configure Integrations</button>
          </div>
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" 
             style={{ zIndex: 1000 }}
             onClick={() => setSelectedAlert(null)}>
          <div className="card w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div className="flex justify-between items-center">
                <h3 className="card-title">{selectedAlert.title}</h3>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedAlert(null)}
                >
                  Close
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div>
                  <div className="text-caption">Alert ID</div>
                  <div className="text-body text-mono">{selectedAlert.id}</div>
                </div>
                <div>
                  <div className="text-caption">Timestamp</div>
                  <div className="text-body">{selectedAlert.timestamp.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-caption">Severity</div>
                  <div className={`status-indicator ${getSeverityClass(selectedAlert.severity)}`}>
                    {selectedAlert.severity}
                  </div>
                </div>
                <div>
                  <div className="text-caption">Status</div>
                  <div className={`status-indicator ${getStatusClass(selectedAlert.status)}`}>
                    {selectedAlert.status}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="text-caption">Description</div>
                <div className="text-body">{selectedAlert.description}</div>
              </div>
              
              <div>
                <div className="text-caption">Automated Action Taken</div>
                <div className="text-body">{selectedAlert.autoAction}</div>
              </div>
              
              <div>
                <div className="text-caption">Potential Impact</div>
                <div className="text-body">{selectedAlert.potentialImpact}</div>
              </div>
              
              <div className="flex gap-3">
                <button className="btn btn-primary">Take Action</button>
                <button className="btn btn-secondary">Assign to Team</button>
                <button className="btn btn-secondary">Add Comment</button>
                <button className="btn btn-danger">Escalate</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertsEnforcementModule;