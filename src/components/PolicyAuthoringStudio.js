import React, { useState } from 'react';

/**
 * Policy, Ethics & Rule Authoring Studio
 * Purpose: Convert ethics and regulation into executable rules
 * Primary Users: Legal Teams, Ethics Officers, Compliance Managers
 * Design Principle: Ethics that execute - natural language to code
 */

const PolicyAuthoringStudio = () => {
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [activeTab, setActiveTab] = useState('editor');
  const [simulationMode, setSimulationMode] = useState(false);

  const policies = [
    {
      id: 'pol-001',
      name: 'EU AI Act Compliance',
      status: 'active',
      version: '2.1',
      jurisdiction: 'EU',
      lastModified: new Date('2024-01-20'),
      author: 'Legal Team',
      description: 'High-risk AI system requirements under EU AI Act',
      rules: 15,
      coverage: '94%',
      naturalLanguage: 'All high-risk AI systems must undergo conformity assessment before deployment...',
      executableCode: `
if (aiSystem.riskCategory === 'high') {
  require(aiSystem.conformityAssessment.status === 'passed');
  require(aiSystem.humanOversight.enabled === true);
  require(aiSystem.accuracyRequirements.met === true);
}
`
    },
    {
      id: 'pol-002',
      name: 'Bias Prevention Framework',
      status: 'draft',
      version: '1.0',
      jurisdiction: 'Global',
      lastModified: new Date('2024-01-22'),
      author: 'Ethics Committee',
      description: 'Comprehensive bias detection and prevention across all AI systems',
      rules: 8,
      coverage: '78%',
      naturalLanguage: 'AI systems shall not discriminate against individuals or groups based on protected characteristics...',
      executableCode: `
for (const characteristic of protectedCharacteristics) {
  const biasScore = calculateBias(modelOutput, characteristic);
  if (biasScore > thresholds[characteristic]) {
    flagForReview(modelOutput, characteristic, biasScore);
  }
}
`
    },
    {
      id: 'pol-003',
      name: 'GDPR Data Protection',
      status: 'active',
      version: '3.2',
      jurisdiction: 'EU',
      lastModified: new Date('2024-01-15'),
      author: 'Data Protection Officer',
      description: 'GDPR compliance for AI systems processing personal data',
      rules: 22,
      coverage: '96%',
      naturalLanguage: 'Processing of personal data by AI systems requires explicit consent and purpose limitation...',
      executableCode: `
if (data.containsPII) {
  require(consent.explicit === true);
  require(purpose.legitimate === true);
  require(dataMinimization.applied === true);
}
`
    }
  ];

  const jurisdictions = [
    {
      region: 'European Union',
      frameworks: ['EU AI Act', 'GDPR', 'Digital Services Act'],
      status: 'active',
      coverage: '18 policies'
    },
    {
      region: 'United States',
      frameworks: ['CCPA', 'Section 508', 'Fair Credit Reporting Act'],
      status: 'active', 
      coverage: '12 policies'
    },
    {
      region: 'Asia Pacific',
      frameworks: ['Privacy Act 1988 (AU)', 'PIPEDA (CA)', 'Personal Data Protection Act (SG)'],
      status: 'active',
      coverage: '8 policies'
    }
  ];

  const simulationResults = {
    totalScenarios: 1000,
    passedScenarios: 847,
    failedScenarios: 153,
    coverage: '84.7%',
    performanceImpact: '+12ms latency',
    falsePositives: 23,
    falseNegatives: 7
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-compliant';
      case 'draft': return 'status-warning';
      case 'deprecated': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  const naturalLanguageToCode = (naturalText) => {
    // Simulated NLP to code conversion
    return `
// Auto-generated from natural language policy
function enforcePolicy(context) {
  // Implementation based on: "${naturalText.substring(0, 50)}..."
  return policyCheck.evaluate(context);
}
`;
  };

  return (
    <div className="container-fluid">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Policy Authoring Studio</h1>
          <p className="text-body-small mt-2">Convert ethics and regulations into executable AI governance rules</p>
        </div>
        
        <div className="flex gap-4">
          <button className="btn btn-secondary">Import Regulation</button>
          <button className="btn btn-secondary">Policy Templates</button>
          <button className="btn btn-primary">Create New Policy</button>
        </div>
      </div>

      {selectedPolicy ? (
        /* Policy Editor View */
        <div>
          <div className="flex items-center gap-4 mb-6">
            <button 
              className="btn btn-secondary"
              onClick={() => setSelectedPolicy(null)}
            >
              ← Back to Policies
            </button>
            <h2 className="text-heading-2 m-0">{selectedPolicy.name}</h2>
            <div className={`status-indicator ${getStatusClass(selectedPolicy.status)}`}>
              {selectedPolicy.status}
            </div>
            <div className="text-body-small">v{selectedPolicy.version}</div>
          </div>

          {/* Editor Tabs */}
          <div className="flex gap-1 mb-6">
            {['editor', 'simulation', 'version-history', 'deployment'].map((tab) => (
              <button
                key={tab}
                className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>

          {activeTab === 'editor' && (
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
              {/* Natural Language Editor */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Natural Language Policy</h3>
                  <p className="card-description">Write policy in plain English</p>
                </div>
                
                <div className="space-y-4">
                  <textarea
                    className="w-full h-64 p-4 border rounded text-mono"
                    style={{ 
                      border: '1px solid var(--border-color)', 
                      borderRadius: 'var(--radius-lg)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-sm)'
                    }}
                    value={selectedPolicy.naturalLanguage}
                    placeholder="Describe the policy in natural language..."
                  />
                  
                  <div className="flex gap-3">
                    <button className="btn btn-primary">Convert to Code</button>
                    <button className="btn btn-secondary">AI Assist</button>
                    <button className="btn btn-secondary">Import from Regulation</button>
                  </div>
                </div>
              </div>

              {/* Executable Code */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Executable Implementation</h3>
                  <p className="card-description">Generated enforcement code</p>
                </div>
                
                <div className="space-y-4">
                  <textarea
                    className="w-full h-64 p-4 border rounded text-mono"
                    style={{ 
                      border: '1px solid var(--border-color)', 
                      borderRadius: 'var(--radius-lg)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-sm)',
                      background: 'var(--color-soft-white)'
                    }}
                    value={selectedPolicy.executableCode}
                    placeholder="// Executable policy implementation"
                  />
                  
                  <div className="flex gap-3">
                    <button className="btn btn-secondary">Validate Syntax</button>
                    <button className="btn btn-secondary">Test Logic</button>
                    <button className="btn btn-secondary">Performance Check</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'simulation' && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Policy Simulation</h3>
                <p className="card-description">"What if this policy were enforced?"</p>
              </div>
              
              <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
                <div>
                  <div className="flex gap-4 mb-6">
                    <button 
                      className={`btn ${simulationMode ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSimulationMode(!simulationMode)}
                    >
                      {simulationMode ? 'Stop Simulation' : 'Start Simulation'}
                    </button>
                    <select className="btn btn-secondary">
                      <option>Last 30 days data</option>
                      <option>Last 90 days data</option>
                      <option>Custom dataset</option>
                    </select>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4" style={{ background: 'var(--color-soft-white)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="text-body font-weight-medium mb-2">Simulation Results</div>
                      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'var(--space-3)' }}>
                        <div>
                          <div className="text-caption">Total Scenarios</div>
                          <div className="text-lg font-weight-bold">{simulationResults.totalScenarios}</div>
                        </div>
                        <div>
                          <div className="text-caption">Passed</div>
                          <div className="text-lg font-weight-bold" style={{ color: 'var(--color-compliant-green)' }}>
                            {simulationResults.passedScenarios}
                          </div>
                        </div>
                        <div>
                          <div className="text-caption">Failed</div>
                          <div className="text-lg font-weight-bold" style={{ color: 'var(--color-critical-red)' }}>
                            {simulationResults.failedScenarios}
                          </div>
                        </div>
                        <div>
                          <div className="text-caption">Coverage</div>
                          <div className="text-lg font-weight-bold">{simulationResults.coverage}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center p-8" style={{ background: 'var(--color-soft-white)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="text-body">Simulation visualization would appear here</div>
                      <div className="text-body-small mt-2">Interactive charts showing policy impact over time</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="card">
                    <h4 className="text-heading-3 mb-4">Performance Impact</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-body">Latency Impact</span>
                        <span className="text-body font-weight-medium">{simulationResults.performanceImpact}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-body">False Positives</span>
                        <span className="text-body font-weight-medium">{simulationResults.falsePositives}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-body">False Negatives</span>
                        <span className="text-body font-weight-medium">{simulationResults.falseNegatives}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card">
                    <h4 className="text-heading-3 mb-4">Recommended Actions</h4>
                    <div className="space-y-2">
                      <div className="text-body-small">• Adjust bias threshold from 25% to 20%</div>
                      <div className="text-body-small">• Add exception for medical emergency scenarios</div>
                      <div className="text-body-small">• Increase confidence requirement to 90%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'deployment' && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Policy Deployment</h3>
                <p className="card-description">Deploy policy across AI systems with versioning and approvals</p>
              </div>
              
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
                <div>
                  <h4 className="text-heading-3 mb-4">Deployment Targets</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input type="checkbox" checked />
                      <span className="text-body">Production Models (12)</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" checked />
                      <span className="text-body">Staging Environment (8)</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" />
                      <span className="text-body">Development (15)</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-heading-3 mb-4">Approval Workflow</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-body">Legal Review</span>
                      <span className="status-indicator status-compliant">Approved</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-body">Ethics Committee</span>
                      <span className="status-indicator status-warning">Pending</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-body">Technical Review</span>
                      <span className="status-indicator status-compliant">Approved</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-heading-3 mb-4">Deployment Options</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="deployment" checked />
                      <span className="text-body">Gradual rollout (20% per day)</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="deployment" />
                      <span className="text-body">Immediate deployment</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="deployment" />
                      <span className="text-body">Scheduled deployment</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button className="btn btn-primary">Deploy Policy</button>
                <button className="btn btn-secondary">Save as Draft</button>
                <button className="btn btn-secondary">Schedule Deployment</button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Policies List View */
        <div>
          <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
            {/* Policies List */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Active Policies</h3>
                <p className="card-description">{policies.length} policies across {jurisdictions.length} jurisdictions</p>
              </div>
              
              <div className="space-y-4">
                {policies.map((policy) => (
                  <div key={policy.id} 
                       className="p-6 cursor-pointer hover:shadow-md transition-shadow" 
                       style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
                       onClick={() => setSelectedPolicy(policy)}>
                    
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-heading-3 m-0">{policy.name}</h4>
                        <div className="text-body-small mt-1">
                          {policy.id} • v{policy.version} • {policy.jurisdiction}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`status-indicator ${getStatusClass(policy.status)}`}>
                          {policy.status}
                        </div>
                        <button className="btn btn-secondary btn-sm">Edit</button>
                      </div>
                    </div>
                    
                    <div className="text-body mb-4">{policy.description}</div>
                    
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-4)' }}>
                      <div>
                        <div className="text-caption">Rules</div>
                        <div className="text-body font-weight-medium">{policy.rules}</div>
                      </div>
                      <div>
                        <div className="text-caption">Coverage</div>
                        <div className="text-body font-weight-medium">{policy.coverage}</div>
                      </div>
                      <div>
                        <div className="text-caption">Author</div>
                        <div className="text-body-small">{policy.author}</div>
                      </div>
                      <div>
                        <div className="text-caption">Last Modified</div>
                        <div className="text-body-small">{policy.lastModified.toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Jurisdiction Mapping */}
            <div className="space-y-6">
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Jurisdiction Mapping</h4>
                  <p className="card-description">Regional compliance frameworks</p>
                </div>
                
                <div className="space-y-4">
                  {jurisdictions.map((jurisdiction, index) => (
                    <div key={index} className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                      <div className="text-body font-weight-medium mb-2">{jurisdiction.region}</div>
                      <div className="text-body-small mb-3">{jurisdiction.coverage}</div>
                      <div className="space-y-1">
                        {jurisdiction.frameworks.map((framework, fIndex) => (
                          <div key={fIndex} className="text-body-small">
                            • {framework}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Policy Templates</h4>
                </div>
                
                <div className="space-y-3">
                  <button className="btn btn-secondary w-full text-left">EU AI Act Template</button>
                  <button className="btn btn-secondary w-full text-left">GDPR Compliance</button>
                  <button className="btn btn-secondary w-full text-left">Bias Prevention</button>
                  <button className="btn btn-secondary w-full text-left">Data Protection</button>
                  <button className="btn btn-secondary w-full text-left">Fairness Framework</button>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">AI Assistance</h4>
                </div>
                
                <div className="space-y-3">
                  <button className="btn btn-primary w-full">Generate Policy from Regulation</button>
                  <button className="btn btn-secondary w-full">Natural Language to Code</button>
                  <button className="btn btn-secondary w-full">Policy Gap Analysis</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PolicyAuthoringStudio;