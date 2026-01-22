import React, { useState } from 'react';

/**
 * Model Lifecycle & Drift Observatory
 * Purpose: Continuous AI governance over time - No blind spots across the lifecycle
 * Primary Users: ML Engineers, Model Managers, Data Scientists
 * Design Principle: Complete visibility from training to retirement
 */

const ModelLifecycleObservatory = () => {
  const [selectedModel, setSelectedModel] = useState(null);
  const [timeRange, setTimeRange] = useState('30d');
  const [metricType, setMetricType] = useState('all');

  const models = [
    {
      id: 'chatbot-v3.2',
      name: 'Customer Support ChatBot',
      status: 'production',
      version: '3.2.1',
      deployedDate: new Date('2024-01-15'),
      lastUpdate: new Date('2024-01-20'),
      trainingData: {
        size: '2.4M samples',
        lastRefresh: new Date('2024-01-18'),
        sources: ['customer_tickets', 'knowledge_base', 'faq_data'],
        quality: 94.2
      },
      performance: {
        accuracy: 87.3,
        latency: 145,
        throughput: 245,
        confidence: 91.7
      },
      bias: {
        overall: 15,
        gender: 8,
        age: 12,
        race: 6
      },
      sustainability: {
        carbonFootprint: '2.3 kg CO2e/day',
        computeEfficiency: 78,
        energyUsage: '12.4 kWh/day'
      },
      drift: {
        concept: 'stable',
        data: 'minor',
        performance: 'stable'
      }
    },
    {
      id: 'credit-scorer-v2.4',
      name: 'Credit Risk Assessment',
      status: 'production',
      version: '2.4.3',
      deployedDate: new Date('2024-01-10'),
      lastUpdate: new Date('2024-01-22'),
      trainingData: {
        size: '1.8M samples',
        lastRefresh: new Date('2024-01-22'),
        sources: ['credit_bureau', 'transaction_history', 'employment_data'],
        quality: 91.8
      },
      performance: {
        accuracy: 92.1,
        latency: 67,
        throughput: 89,
        confidence: 94.3
      },
      bias: {
        overall: 34,
        gender: 28,
        age: 22,
        race: 45
      },
      sustainability: {
        carbonFootprint: '1.1 kg CO2e/day',
        computeEfficiency: 85,
        energyUsage: '5.7 kWh/day'
      },
      drift: {
        concept: 'detected',
        data: 'moderate',
        performance: 'declining'
      }
    },
    {
      id: 'content-gen-v4.0',
      name: 'Marketing Content Generator',
      status: 'staging',
      version: '4.0.1',
      deployedDate: new Date('2024-01-20'),
      lastUpdate: new Date('2024-01-22'),
      trainingData: {
        size: '5.2M samples',
        lastRefresh: new Date('2024-01-19'),
        sources: ['marketing_copy', 'brand_guidelines', 'campaign_data'],
        quality: 89.4
      },
      performance: {
        accuracy: 76.8,
        latency: 456,
        throughput: 34,
        confidence: 73.2
      },
      bias: {
        overall: 28,
        gender: 15,
        age: 31,
        race: 19
      },
      sustainability: {
        carbonFootprint: '8.7 kg CO2e/day',
        computeEfficiency: 45,
        energyUsage: '34.2 kWh/day'
      },
      drift: {
        concept: 'major',
        data: 'severe',
        performance: 'declining'
      }
    }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'production': return 'status-compliant';
      case 'staging': return 'status-warning';
      case 'retired': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  const getDriftClass = (level) => {
    switch (level) {
      case 'stable': return 'status-compliant';
      case 'minor': case 'moderate': return 'status-warning';
      case 'major': case 'severe': case 'detected': case 'declining': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  const getBiasScoreClass = (score) => {
    if (score <= 20) return 'risk-score-low';
    if (score <= 40) return 'risk-score-medium';
    return 'risk-score-high';
  };

  const formatDate = (date) => {
    return date.toLocaleDateString();
  };

  const getDaysAgo = (date) => {
    const diff = Date.now() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days} days ago`;
  };

  return (
    <div className="container-fluid">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Model Lifecycle Observatory</h1>
          <p className="text-body-small mt-2">Complete model governance from training to retirement</p>
        </div>
        
        <div className="flex gap-4">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <select 
            value={metricType} 
            onChange={(e) => setMetricType(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="all">All Metrics</option>
            <option value="performance">Performance</option>
            <option value="bias">Bias</option>
            <option value="sustainability">Sustainability</option>
            <option value="drift">Drift Detection</option>
          </select>
          
          <button className="btn btn-primary">Model Health Report</button>
        </div>
      </div>

      {selectedModel ? (
        /* Detailed Model View */
        <div>
          <div className="flex items-center gap-4 mb-6">
            <button 
              className="btn btn-secondary"
              onClick={() => setSelectedModel(null)}
            >
              ← Back to Models
            </button>
            <h2 className="text-heading-2 m-0">{selectedModel.name}</h2>
            <div className={`status-indicator ${getStatusClass(selectedModel.status)}`}>
              {selectedModel.status}
            </div>
            <div className="text-body-small">v{selectedModel.version}</div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
            {/* Main Content */}
            <div className="space-y-6">
              {/* Performance vs Ethics Trade-offs */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Performance vs Ethics Analysis</h3>
                  <p className="card-description">Tracking the balance between model performance and ethical compliance</p>
                </div>
                
                <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
                  <div className="metric-card">
                    <div className="metric-value">{selectedModel.performance.accuracy}%</div>
                    <div className="metric-label">Accuracy</div>
                    <div className="metric-change positive">+2.1% vs baseline</div>
                  </div>
                  <div className="metric-card">
                    <div className={`metric-value ${getBiasScoreClass(selectedModel.bias.overall)}`}>
                      {selectedModel.bias.overall}
                    </div>
                    <div className="metric-label">Bias Score</div>
                    <div className="metric-change negative">+5 vs last week</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-value">{selectedModel.performance.confidence}%</div>
                    <div className="metric-label">Confidence</div>
                    <div className="metric-change positive">+1.2% vs baseline</div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-value">{selectedModel.sustainability.computeEfficiency}%</div>
                    <div className="metric-label">Efficiency</div>
                    <div className="metric-change positive">+8% improvement</div>
                  </div>
                </div>
                
                <div className="text-center p-8 mt-6" style={{ background: 'var(--color-soft-white)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="text-body">Performance vs Ethics Trade-off Chart</div>
                  <div className="text-body-small mt-2">Interactive visualization showing correlation between accuracy and bias over time</div>
                </div>
              </div>

              {/* Training Data Lineage */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Training Data Lineage</h3>
                  <p className="card-description">Complete data provenance and quality tracking</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-body font-weight-medium">Dataset Size</div>
                      <div className="text-body-small">Total training samples</div>
                    </div>
                    <div className="text-body font-weight-medium">{selectedModel.trainingData.size}</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-body font-weight-medium">Data Quality Score</div>
                      <div className="text-body-small">Automated quality assessment</div>
                    </div>
                    <div className="text-body font-weight-medium">{selectedModel.trainingData.quality}%</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-body font-weight-medium">Last Data Refresh</div>
                      <div className="text-body-small">Most recent training data update</div>
                    </div>
                    <div className="text-body font-weight-medium">{formatDate(selectedModel.trainingData.lastRefresh)}</div>
                  </div>
                  
                  <div>
                    <div className="text-body font-weight-medium mb-2">Data Sources</div>
                    <div className="flex gap-2">
                      {selectedModel.trainingData.sources.map((source, index) => (
                        <span key={index} className="status-indicator status-compliant"
                              style={{ fontSize: 'var(--text-xs)', padding: 'var(--space-1) var(--space-2)' }}>
                          {source.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Drift Detection */}
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Drift Detection & Analysis</h3>
                  <p className="card-description">Monitoring data drift, concept drift, and performance degradation</p>
                </div>
                
                <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
                  <div className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                    <div className="text-center">
                      <div className={`status-indicator ${getDriftClass(selectedModel.drift.concept)} mb-3`}>
                        {selectedModel.drift.concept}
                      </div>
                      <div className="text-body font-weight-medium">Concept Drift</div>
                      <div className="text-body-small mt-1">Model understanding changes</div>
                    </div>
                  </div>
                  
                  <div className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                    <div className="text-center">
                      <div className={`status-indicator ${getDriftClass(selectedModel.drift.data)} mb-3`}>
                        {selectedModel.drift.data}
                      </div>
                      <div className="text-body font-weight-medium">Data Drift</div>
                      <div className="text-body-small mt-1">Input distribution changes</div>
                    </div>
                  </div>
                  
                  <div className="p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                    <div className="text-center">
                      <div className={`status-indicator ${getDriftClass(selectedModel.drift.performance)} mb-3`}>
                        {selectedModel.drift.performance}
                      </div>
                      <div className="text-body font-weight-medium">Performance Drift</div>
                      <div className="text-body-small mt-1">Accuracy degradation</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Model Metadata */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Model Information</h4>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-caption">Model ID</div>
                    <div className="text-body-small text-mono">{selectedModel.id}</div>
                  </div>
                  <div>
                    <div className="text-caption">Deployed</div>
                    <div className="text-body-small">{formatDate(selectedModel.deployedDate)}</div>
                  </div>
                  <div>
                    <div className="text-caption">Last Update</div>
                    <div className="text-body-small">{getDaysAgo(selectedModel.lastUpdate)}</div>
                  </div>
                  <div>
                    <div className="text-caption">Current Version</div>
                    <div className="text-body-small">v{selectedModel.version}</div>
                  </div>
                </div>
              </div>

              {/* Sustainability Metrics */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Sustainability Impact</h4>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-body">Carbon Footprint</span>
                    <span className="text-body font-weight-medium">{selectedModel.sustainability.carbonFootprint}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body">Energy Usage</span>
                    <span className="text-body font-weight-medium">{selectedModel.sustainability.energyUsage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body">Compute Efficiency</span>
                    <span className="text-body font-weight-medium">{selectedModel.sustainability.computeEfficiency}%</span>
                  </div>
                </div>
              </div>

              {/* Bias Breakdown */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Bias Analysis</h4>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-body">Overall Score</span>
                    <span className={`text-body font-weight-medium ${getBiasScoreClass(selectedModel.bias.overall)}`}>
                      {selectedModel.bias.overall}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body">Gender Bias</span>
                    <span className={`text-body font-weight-medium ${getBiasScoreClass(selectedModel.bias.gender)}`}>
                      {selectedModel.bias.gender}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body">Age Bias</span>
                    <span className={`text-body font-weight-medium ${getBiasScoreClass(selectedModel.bias.age)}`}>
                      {selectedModel.bias.age}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body">Racial Bias</span>
                    <span className={`text-body font-weight-medium ${getBiasScoreClass(selectedModel.bias.race)}`}>
                      {selectedModel.bias.race}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Model Actions</h4>
                </div>
                
                <div className="space-y-3">
                  <button className="btn btn-secondary w-full">Retrain Model</button>
                  <button className="btn btn-secondary w-full">Update Dataset</button>
                  <button className="btn btn-secondary w-full">Export Metrics</button>
                  <button className="btn btn-danger w-full">Retire Model</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Models List View */
        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Model Registry</h3>
              <p className="card-description">{models.length} models under governance</p>
            </div>
            
            <div className="space-y-4">
              {models.map((model) => (
                <div key={model.id} 
                     className="p-6 cursor-pointer hover:shadow-md transition-shadow" 
                     style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}
                     onClick={() => setSelectedModel(model)}>
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-heading-3 m-0">{model.name}</h4>
                      <div className="text-body-small mt-1">
                        {model.id} • v{model.version} • Deployed {getDaysAgo(model.deployedDate)}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`status-indicator ${getStatusClass(model.status)}`}>
                        {model.status}
                      </div>
                      <button className="btn btn-secondary btn-sm">View Details</button>
                    </div>
                  </div>
                  
                  <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-4)' }}>
                    <div>
                      <div className="text-caption">Accuracy</div>
                      <div className="text-body font-weight-medium">{model.performance.accuracy}%</div>
                    </div>
                    <div>
                      <div className="text-caption">Bias Score</div>
                      <div className={`text-body font-weight-medium ${getBiasScoreClass(model.bias.overall)}`}>
                        {model.bias.overall}
                      </div>
                    </div>
                    <div>
                      <div className="text-caption">Latency</div>
                      <div className="text-body font-weight-medium">{model.performance.latency}ms</div>
                    </div>
                    <div>
                      <div className="text-caption">Carbon Footprint</div>
                      <div className="text-body font-weight-medium">{model.sustainability.carbonFootprint}</div>
                    </div>
                    <div>
                      <div className="text-caption">Data Drift</div>
                      <div className={`status-indicator ${getDriftClass(model.drift.data)}`}>
                        {model.drift.data}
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

export default ModelLifecycleObservatory;