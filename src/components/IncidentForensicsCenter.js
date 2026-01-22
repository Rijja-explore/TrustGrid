import React, { useState } from 'react';

/**
 * Incident, Violation & Forensics Center
 * Purpose: Courtroom-grade analysis - "What went wrong, when, why — and can we prove it?"
 * Primary Users: Legal Teams, Compliance Officers, Risk Managers
 * Design Principle: Courtroom-grade explainability and evidence preservation
 */

const IncidentForensicsCenter = () => {
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterTimeRange, setFilterTimeRange] = useState('30d');
  const [searchQuery, setSearchQuery] = useState('');

  const incidents = [
    {
      id: 'INC-2024-001',
      timestamp: new Date('2024-01-22T10:30:00'),
      title: 'PII Exposure in Customer Support Bot',
      severity: 'critical',
      status: 'investigating',
      modelId: 'chatbot-v3.2',
      affectedUsers: 127,
      jurisdiction: 'EU',
      potentialFine: '€4.2M',
      category: 'data_privacy',
      description: 'Customer support bot exposed personal data in responses to unrelated queries',
      rootCause: 'Training data contamination',
      businessImpact: 'High - potential GDPR violation',
      evidence: ['audit_logs', 'model_outputs', 'training_data', 'user_sessions'],
      remediation: [
        { action: 'Immediate model shutdown', status: 'completed', timestamp: '10:31 AM' },
        { action: 'User notification initiated', status: 'completed', timestamp: '10:45 AM' },
        { action: 'Legal team notified', status: 'completed', timestamp: '11:00 AM' },
        { action: 'Model retraining started', status: 'in_progress', timestamp: '2:30 PM' },
        { action: 'Regulator notification', status: 'pending', timestamp: 'TBD' }
      ]
    },
    {
      id: 'INC-2024-002',
      timestamp: new Date('2024-01-21T15:45:00'),
      title: 'Bias Detection in Loan Application Scoring',
      severity: 'high',
      status: 'resolved',
      modelId: 'credit-scorer-v2.4',
      affectedUsers: 89,
      jurisdiction: 'US',
      potentialFine: '$1.8M',
      category: 'algorithmic_bias',
      description: 'Credit scoring model showed systematic bias against minority applicants',
      rootCause: 'Biased training data from historical lending patterns',
      businessImpact: 'Medium - regulatory scrutiny, reputation risk',
      evidence: ['bias_analysis', 'statistical_reports', 'training_data', 'decision_logs'],
      remediation: [
        { action: 'Model audit initiated', status: 'completed', timestamp: '3:50 PM' },
        { action: 'Bias correction applied', status: 'completed', timestamp: 'Jan 22, 9:00 AM' },
        { action: 'Affected decisions reviewed', status: 'completed', timestamp: 'Jan 22, 11:30 AM' },
        { action: 'Customer notifications sent', status: 'completed', timestamp: 'Jan 22, 2:00 PM' }
      ]
    },
    {
      id: 'INC-2024-003',
      timestamp: new Date('2024-01-20T08:15:00'),
      title: 'Hallucination in Medical Content Generation',
      severity: 'critical',
      status: 'resolved',
      modelId: 'medical-content-gen-v1.2',
      affectedUsers: 45,
      jurisdiction: 'Global',
      potentialFine: 'N/A - internal use',
      category: 'hallucination',
      description: 'Medical content generator produced false medical information in patient communications',
      rootCause: 'Model confidence calibration failure',
      businessImpact: 'Critical - patient safety risk',
      evidence: ['generated_content', 'confidence_scores', 'medical_validation', 'patient_impact'],
      remediation: [
        { action: 'Immediate content recall', status: 'completed', timestamp: '8:20 AM' },
        { action: 'Medical review of all outputs', status: 'completed', timestamp: '10:00 AM' },
        { action: 'Patient safety notifications', status: 'completed', timestamp: '12:00 PM' },
        { action: 'Model validation enhancement', status: 'completed', timestamp: 'Jan 21, 4:00 PM' }
      ]
    }
  ];

  const timelineData = selectedIncident ? [
    { 
      time: '10:30:00', 
      event: 'Initial detection via automated PII scanner',
      type: 'detection',
      evidence: 'AUTO-SCAN-LOG-001'
    },
    {
      time: '10:30:15',
      event: 'Alert escalated to on-call engineer',
      type: 'escalation',
      evidence: 'ALERT-ESC-001'
    },
    {
      time: '10:31:00',
      event: 'Model endpoint disabled via emergency protocol',
      type: 'response',
      evidence: 'EMERGENCY-SHUTDOWN-001'
    },
    {
      time: '10:45:00',
      event: 'User notification process initiated',
      type: 'communication',
      evidence: 'USER-NOTIF-BATCH-001'
    },
    {
      time: '11:00:00',
      event: 'Legal and compliance teams notified',
      type: 'escalation',
      evidence: 'LEGAL-NOTIF-001'
    }
  ] : [];

  const blastRadiusAnalysis = {
    totalUsers: 127,
    jurisdictions: ['Germany', 'France', 'Netherlands', 'Belgium'],
    dataTypes: ['Email addresses', 'Phone numbers', 'Customer IDs', 'Transaction history'],
    timeWindow: '72 hours',
    estimatedRecords: 1243,
    complianceFrameworks: ['GDPR', 'Privacy Act 1988 (AU)', 'PIPEDA (CA)']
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
      case 'investigating': return 'status-warning';
      case 'resolved': return 'status-compliant';
      case 'pending': return 'status-warning';
      default: return 'status-compliant';
    }
  };

  const getRemediationStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-compliant';
      case 'in_progress': return 'status-warning';
      case 'pending': return 'status-warning';
      default: return 'status-compliant';
    }
  };

  const getTimelineTypeIcon = (type) => {
    switch (type) {
      case 'detection': return '🔍';
      case 'escalation': return '⚡';
      case 'response': return '🛡️';
      case 'communication': return '📢';
      default: return '📝';
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    if (filterSeverity !== 'all' && incident.severity !== filterSeverity) return false;
    if (searchQuery && !incident.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Incident Forensics Center</h1>
          <p className="text-body-small mt-2">Comprehensive incident analysis and evidence preservation</p>
        </div>
        
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search incidents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="btn btn-secondary"
            style={{ minWidth: '200px' }}
          />
          
          <select 
            value={filterSeverity} 
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          
          <select 
            value={filterTimeRange} 
            onChange={(e) => setFilterTimeRange(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="btn btn-primary">Export Incident Report</button>
        </div>
      </div>

      {selectedIncident ? (
        /* Detailed Incident View */
        <div>
          <div className="flex items-center gap-4 mb-6">
            <button 
              className="btn btn-secondary"
              onClick={() => setSelectedIncident(null)}
            >
              ← Back to Incidents
            </button>
            <h2 className="text-heading-2 m-0">{selectedIncident.title}</h2>
            <div className={`status-indicator ${getSeverityClass(selectedIncident.severity)}`}>
              {selectedIncident.severity}
            </div>
            <div className={`status-indicator ${getStatusClass(selectedIncident.status)}`}>
              {selectedIncident.status}
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
            {/* Main Content */}
            <div className="space-y-6">
              {/* Incident Overview */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Incident Overview</h3>
                </div>
                
                <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
                  <div className="space-y-4">
                    <div>
                      <div className="text-caption">Description</div>
                      <div className="text-body mt-1">{selectedIncident.description}</div>
                    </div>
                    
                    <div>
                      <div className="text-caption">Root Cause Analysis</div>
                      <div className="text-body mt-1">{selectedIncident.rootCause}</div>
                    </div>
                    
                    <div>
                      <div className="text-caption">Business Impact</div>
                      <div className="text-body mt-1">{selectedIncident.businessImpact}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-caption">Incident ID</div>
                      <div className="text-body text-mono mt-1">{selectedIncident.id}</div>
                    </div>
                    
                    <div>
                      <div className="text-caption">Affected Model</div>
                      <div className="text-body text-mono mt-1">{selectedIncident.modelId}</div>
                    </div>
                    
                    <div>
                      <div className="text-caption">Timestamp</div>
                      <div className="text-body mt-1">{selectedIncident.timestamp.toLocaleString()}</div>
                    </div>
                    
                    <div>
                      <div className="text-caption">Jurisdiction</div>
                      <div className="text-body mt-1">{selectedIncident.jurisdiction}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Incident Timeline */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Incident Timeline Reconstruction</h3>
                  <p className="card-description">Chronological sequence of events with evidence links</p>
                </div>
                
                <div className="space-y-4">
                  {timelineData.map((event, index) => (
                    <div key={index} className="flex items-start gap-4 p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="text-2xl">{getTimelineTypeIcon(event.type)}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-body font-weight-medium">{event.event}</div>
                            <div className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
                              Evidence ID: <span className="text-mono">{event.evidence}</span>
                            </div>
                          </div>
                          <div className="text-body-small text-mono">{event.time}</div>
                        </div>
                      </div>
                      <button className="btn btn-secondary btn-sm">View Evidence</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Remediation Actions */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Remediation Actions</h3>
                  <p className="card-description">Response timeline and corrective measures</p>
                </div>
                
                <div className="space-y-3">
                  {selectedIncident.remediation.map((action, index) => (
                    <div key={index} className="flex items-center justify-between p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="flex items-center gap-4">
                        <div className={`status-indicator ${getRemediationStatusClass(action.status)}`}>
                          {action.status.replace('_', ' ')}
                        </div>
                        <div className="text-body">{action.action}</div>
                      </div>
                      <div className="text-body-small text-mono">{action.timestamp}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Blast Radius Analysis */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Blast Radius Analysis</h4>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-caption">Affected Users</div>
                    <div className="text-2xl font-weight-bold mt-1" style={{ color: 'var(--color-critical-red)' }}>
                      {blastRadiusAnalysis.totalUsers.toLocaleString()}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-caption">Time Window</div>
                    <div className="text-body font-weight-medium mt-1">{blastRadiusAnalysis.timeWindow}</div>
                  </div>
                  
                  <div>
                    <div className="text-caption">Estimated Records</div>
                    <div className="text-body font-weight-medium mt-1">{blastRadiusAnalysis.estimatedRecords.toLocaleString()}</div>
                  </div>
                  
                  <div>
                    <div className="text-caption">Jurisdictions</div>
                    <div className="space-y-1 mt-1">
                      {blastRadiusAnalysis.jurisdictions.map((jurisdiction, index) => (
                        <div key={index} className="text-body-small">{jurisdiction}</div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-caption">Data Types Exposed</div>
                    <div className="space-y-1 mt-1">
                      {blastRadiusAnalysis.dataTypes.map((dataType, index) => (
                        <div key={index} className="text-body-small">{dataType}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Evidence Vault */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Evidence Vault</h4>
                </div>
                
                <div className="space-y-3">
                  {selectedIncident.evidence.map((evidence, index) => (
                    <div key={index} className="flex justify-between items-center p-3" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="text-body-small capitalize">{evidence.replace('_', ' ')}</div>
                      <button className="btn btn-secondary btn-sm">Download</button>
                    </div>
                  ))}
                </div>
                
                <button className="btn btn-primary w-full mt-4">Package All Evidence</button>
              </div>

              {/* Legal Actions */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Legal & Compliance</h4>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-caption">Potential Fine</div>
                    <div className="text-body font-weight-medium mt-1" style={{ color: 'var(--color-critical-red)' }}>
                      {selectedIncident.potentialFine}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-caption">Compliance Frameworks</div>
                    <div className="space-y-1 mt-1">
                      {blastRadiusAnalysis.complianceFrameworks.map((framework, index) => (
                        <div key={index} className="text-body-small">{framework}</div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="btn btn-secondary btn-sm flex-1">Contact Legal</button>
                    <button className="btn btn-secondary btn-sm flex-1">File Report</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Incidents List View */
        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Incident Registry</h3>
              <p className="card-description">
                {filteredIncidents.length} of {incidents.length} incidents shown
              </p>
            </div>
            
            <div className="space-y-4">
              {filteredIncidents.map((incident) => (
                <div key={incident.id} className="p-6 cursor-pointer hover:shadow-md transition-shadow" 
                     style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
                     onClick={() => setSelectedIncident(incident)}>
                  
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-4">
                      <div className={`status-indicator ${getSeverityClass(incident.severity)}`}>
                        {incident.severity}
                      </div>
                      <div>
                        <h4 className="text-heading-3 m-0">{incident.title}</h4>
                        <div className="text-body-small mt-1">
                          {incident.id} • {incident.timestamp.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`status-indicator ${getStatusClass(incident.status)}`}>
                        {incident.status}
                      </div>
                      <button className="btn btn-secondary btn-sm">View Details</button>
                    </div>
                  </div>
                  
                  <div className="text-body mb-4">{incident.description}</div>
                  
                  <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
                    <div>
                      <div className="text-caption">Model</div>
                      <div className="text-body-small text-mono mt-1">{incident.modelId}</div>
                    </div>
                    <div>
                      <div className="text-caption">Affected Users</div>
                      <div className="text-body-small mt-1">{incident.affectedUsers.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-caption">Jurisdiction</div>
                      <div className="text-body-small mt-1">{incident.jurisdiction}</div>
                    </div>
                    <div>
                      <div className="text-caption">Potential Impact</div>
                      <div className="text-body-small mt-1" style={{ color: 'var(--color-critical-red)' }}>
                        {incident.potentialFine}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncidentForensicsCenter;