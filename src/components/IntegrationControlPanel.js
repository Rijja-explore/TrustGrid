import React, { useState } from 'react';

/**
 * Integration & MLOps Control Panel
 * Purpose: Seamless enterprise adoption with plug-in deployment
 * Primary Users: DevOps Teams, MLOps Engineers, IT Administrators
 * Design Principle: Plug-in, not rip-and-replace
 */

const IntegrationControlPanel = () => {
  const [selectedIntegration, setSelectedIntegration] = useState(null);
  const [deploymentMode, setDeploymentMode] = useState('audit-only');
  const [securityLevel, setSecurityLevel] = useState('enterprise');

  const connectedSystems = [
    {
      id: 'kubeflow-prod',
      name: 'Kubeflow Production',
      type: 'ML Platform',
      status: 'active',
      models: 12,
      lastSync: new Date('2024-01-22T14:15:00'),
      version: 'v1.7.0',
      health: 'healthy',
      throughput: '2.4k req/min'
    },
    {
      id: 'azure-ml',
      name: 'Azure ML Studio',
      type: 'Cloud ML',
      status: 'active',
      models: 8,
      lastSync: new Date('2024-01-22T14:12:00'),
      version: 'v2.0',
      health: 'healthy',
      throughput: '1.8k req/min'
    },
    {
      id: 'sagemaker-dev',
      name: 'AWS SageMaker Dev',
      type: 'Cloud ML',
      status: 'warning',
      models: 5,
      lastSync: new Date('2024-01-22T13:45:00'),
      version: 'Latest',
      health: 'degraded',
      throughput: '890 req/min'
    },
    {
      id: 'on-prem-cluster',
      name: 'On-Premises GPU Cluster',
      type: 'Infrastructure',
      status: 'active',
      models: 15,
      lastSync: new Date('2024-01-22T14:10:00'),
      version: 'v2.1.3',
      health: 'healthy',
      throughput: '3.2k req/min'
    }
  ];

  const dataSources = [
    {
      id: 'postgres-main',
      name: 'PostgreSQL Main DB',
      type: 'Database',
      status: 'connected',
      records: '2.4M',
      lastUpdated: '5 min ago',
      privacy: 'PII detected',
      compliance: 'GDPR compliant'
    },
    {
      id: 's3-training',
      name: 'S3 Training Data Lake',
      type: 'Object Storage',
      status: 'connected',
      records: '47GB',
      lastUpdated: '1 hour ago',
      privacy: 'Anonymized',
      compliance: 'SOC 2 compliant'
    },
    {
      id: 'kafka-stream',
      name: 'Kafka Event Stream',
      type: 'Stream',
      status: 'active',
      records: '15k/sec',
      lastUpdated: 'Real-time',
      privacy: 'Mixed',
      compliance: 'Review required'
    }
  ];

  const accessControlRoles = [
    {
      role: 'AI Engineer',
      users: 24,
      permissions: ['model_deploy', 'data_read', 'audit_view'],
      lastModified: '2024-01-20'
    },
    {
      role: 'Compliance Officer',
      users: 8,
      permissions: ['audit_full', 'policy_edit', 'incident_manage'],
      lastModified: '2024-01-18'
    },
    {
      role: 'Risk Manager',
      users: 12,
      permissions: ['risk_view', 'alert_config', 'report_generate'],
      lastModified: '2024-01-15'
    },
    {
      role: 'System Admin',
      users: 6,
      permissions: ['system_admin', 'user_manage', 'integration_config'],
      lastModified: '2024-01-22'
    }
  ];

  const deploymentModes = {
    'audit-only': {
      name: 'Audit Only',
      description: 'Monitor and log without intervention',
      impact: 'Zero performance impact',
      features: ['Real-time monitoring', 'Compliance logging', 'Risk scoring']
    },
    'shadow': {
      name: 'Shadow Mode',
      description: 'Run parallel analysis without affecting production',
      impact: 'Minimal latency increase',
      features: ['Parallel processing', 'A/B comparison', 'Safe testing']
    },
    'inline-enforcement': {
      name: 'Inline Enforcement',
      description: 'Active policy enforcement and blocking',
      impact: 'Real-time protection',
      features: ['Automatic blocking', 'Policy enforcement', 'Active remediation']
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': case 'connected': case 'healthy': return 'status-compliant';
      case 'warning': case 'degraded': return 'status-warning';
      case 'error': case 'disconnected': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  return (
    <div className="container-fluid">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Integration & MLOps Control Panel</h1>
          <p className="text-body-small mt-2">Enterprise AI system integration and deployment management</p>
        </div>
        
        <div className="flex gap-4">
          <select 
            value={deploymentMode} 
            onChange={(e) => setDeploymentMode(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="audit-only">Audit Only Mode</option>
            <option value="shadow">Shadow Mode</option>
            <option value="inline-enforcement">Inline Enforcement</option>
          </select>
          
          <button className="btn btn-primary">Add New Integration</button>
        </div>
      </div>

      {/* Deployment Mode Configuration */}
      <div className="card mb-8">
        <div className="card-header">
          <h3 className="card-title">Deployment Mode Configuration</h3>
          <p className="card-description">Choose how TRUSTGRID integrates with your AI systems</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
          {Object.entries(deploymentModes).map(([mode, config]) => (
            <div key={mode} 
                 className={`p-4 cursor-pointer border-2 rounded-lg transition-all ${
                   deploymentMode === mode ? 'border-electric-indigo' : 'border-border-color'
                 }`}
                 style={{ 
                   border: `2px solid ${deploymentMode === mode ? 'var(--color-electric-indigo)' : 'var(--border-color)'}`,
                   borderRadius: 'var(--radius-lg)'
                 }}
                 onClick={() => setDeploymentMode(mode)}>
              
              <div className="flex items-center gap-3 mb-3">
                <input 
                  type="radio" 
                  checked={deploymentMode === mode}
                  onChange={() => setDeploymentMode(mode)}
                  className="text-electric-indigo"
                />
                <div className="text-body font-weight-medium">{config.name}</div>
              </div>
              
              <div className="text-body-small mb-3">{config.description}</div>
              <div className="text-body-small mb-3" style={{ color: 'var(--color-electric-indigo)' }}>
                {config.impact}
              </div>
              
              <div className="space-y-1">
                {config.features.map((feature, index) => (
                  <div key={index} className="text-body-small flex items-center gap-2">
                    <span style={{ color: 'var(--color-compliant-green)' }}>✓</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        {/* Connected Systems */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Connected ML Systems</h3>
            <p className="card-description">Active integrations with AI/ML platforms</p>
          </div>
          
          <div className="space-y-4">
            {connectedSystems.map((system) => (
              <div key={system.id} className="flex items-center justify-between p-4" 
                   style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                
                <div className="flex items-center gap-4">
                  <div className={`status-indicator ${getStatusClass(system.status)}`}>
                    {system.status}
                  </div>
                  <div>
                    <div className="text-body font-weight-medium">{system.name}</div>
                    <div className="text-body-small">{system.type} • v{system.version}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-body font-weight-medium">{system.models}</div>
                    <div className="text-caption">Models</div>
                  </div>
                  <div className="text-center">
                    <div className="text-body font-weight-medium">{system.throughput}</div>
                    <div className="text-caption">Throughput</div>
                  </div>
                  <div className="text-center">
                    <div className="text-body-small">{system.lastSync.toLocaleTimeString()}</div>
                    <div className="text-caption">Last Sync</div>
                  </div>
                  <button className="btn btn-secondary btn-sm">Configure</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="btn btn-primary mt-4">Add Integration</button>
        </div>

        {/* Security & Access Control */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Data Sources</h4>
            </div>
            
            <div className="space-y-3">
              {dataSources.map((source) => (
                <div key={source.id} className="p-3" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-body font-weight-medium">{source.name}</div>
                    <div className={`status-indicator ${getStatusClass(source.status)}`}>
                      {source.status}
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-body-small">Records</span>
                      <span className="text-body-small font-weight-medium">{source.records}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-body-small">Privacy</span>
                      <span className="text-body-small">{source.privacy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-body-small">Compliance</span>
                      <span className="text-body-small">{source.compliance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Access Control (RBAC)</h4>
            </div>
            
            <div className="space-y-3">
              {accessControlRoles.map((role) => (
                <div key={role.role} className="p-3" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-body font-weight-medium">{role.role}</div>
                    <div className="text-body-small">{role.users} users</div>
                  </div>
                  
                  <div className="text-body-small mb-2">
                    {role.permissions.length} permissions
                  </div>
                  
                  <div className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
                    Modified: {role.lastModified}
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn btn-secondary w-full mt-3">Manage Roles</button>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Security Status</h4>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-body">API Authentication</span>
                <span className="status-indicator status-compliant">OAuth 2.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Data Encryption</span>
                <span className="status-indicator status-compliant">AES-256</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Network Security</span>
                <span className="status-indicator status-compliant">TLS 1.3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Audit Logging</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body">Tamper Detection</span>
                <span className="status-indicator status-compliant">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Configuration */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Policy Configuration</h3>
          <p className="card-description">Configure bias thresholds, jurisdiction rules, and enforcement policies</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
          <div>
            <h4 className="text-heading-3 mb-4">Bias Detection Thresholds</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">Gender Bias Alert</span>
                <span className="text-body font-weight-medium">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Age Discrimination</span>
                <span className="text-body font-weight-medium">20%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Racial Bias Alert</span>
                <span className="text-body font-weight-medium">15%</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-heading-3 mb-4">Jurisdiction Rules</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">EU (GDPR)</span>
                <span className="status-indicator status-compliant">Strict</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">US (State Laws)</span>
                <span className="status-indicator status-warning">Moderate</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">APAC Region</span>
                <span className="status-indicator status-compliant">Standard</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-heading-3 mb-4">Enforcement Actions</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-body">Auto-block High Risk</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Alert on Medium Risk</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">Log All Decisions</span>
                <span className="status-indicator status-compliant">Enabled</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <button className="btn btn-primary">Update Policies</button>
          <button className="btn btn-secondary">Test Configuration</button>
          <button className="btn btn-secondary">Export Settings</button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationControlPanel;