import React, { useState } from 'react';

/**
 * Executive Risk Overview Module
 * Purpose: Board-ready dashboard answering "Are our AI systems safe, compliant, and defensible?"
 * Primary Users: C-Suite, Board Members, ESG Teams
 * Design Principle: Board-ready, no technical jargon, defensible summaries
 */

const ExecutiveOverview = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedRegion, setSelectedRegion] = useState('global');

  // Mock data - in production this would come from APIs
  const overallRiskScore = 78;
  const complianceStatus = {
    'EU AI Act': { status: 'compliant', score: 92 },
    'GDPR': { status: 'compliant', score: 88 },
    'ISO 42001': { status: 'warning', score: 75 },
    'SOC 2': { status: 'compliant', score: 94 }
  };

  const riskBreakdown = [
    { category: 'Bias & Fairness', score: 82, trend: 'improving', change: '+3%' },
    { category: 'Hallucination Risk', score: 74, trend: 'declining', change: '-2%' },
    { category: 'Data Leakage', score: 89, trend: 'stable', change: '0%' },
    { category: 'Compliance Gaps', score: 76, trend: 'improving', change: '+5%' },
    { category: 'ESG Impact', score: 85, trend: 'improving', change: '+1%' }
  ];

  const topRisks = [
    {
      department: 'Customer Service',
      model: 'ChatBot-v2.1',
      risk: 'Bias detection in loan approvals',
      severity: 'high',
      geography: 'EU',
      impact: '€2.1M potential fine'
    },
    {
      department: 'HR',
      model: 'RecruitAI-Pro',
      risk: 'Gender bias in candidate screening',
      severity: 'medium',
      geography: 'US',
      impact: 'Legal compliance risk'
    },
    {
      department: 'Marketing',
      model: 'ContentGen-3.0',
      risk: 'PII exposure in generated content',
      severity: 'high',
      geography: 'Global',
      impact: 'GDPR violation potential'
    }
  ];

  const esgMetrics = {
    fairnessScore: 84,
    carbonFootprint: '12.4 tCO2e',
    computeEfficiency: '+15%',
    biasIncidents: 3,
    transparencyIndex: 91
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'high': return 'status-critical';
      case 'medium': return 'status-warning';
      case 'low': return 'status-compliant';
      default: return 'status-compliant';
    }
  };

  const getRiskScoreClass = (score) => {
    if (score >= 80) return 'risk-score-low';
    if (score >= 60) return 'risk-score-medium';
    return 'risk-score-high';
  };

  const getComplianceStatus = (status) => {
    switch (status) {
      case 'compliant': return 'status-compliant';
      case 'warning': return 'status-warning';
      case 'critical': return 'status-critical';
      default: return 'status-compliant';
    }
  };

  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-heading-1 m-0">Executive Risk Overview</h1>
          <p className="text-body-small mt-2">Enterprise-wide AI governance and compliance status</p>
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
            value={selectedRegion} 
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="btn btn-secondary"
          >
            <option value="global">Global</option>
            <option value="eu">European Union</option>
            <option value="us">United States</option>
            <option value="apac">Asia Pacific</option>
          </select>
          
          <button className="btn btn-primary">Generate Board Report</button>
        </div>
      </div>

      {/* Overall Risk Score */}
      <div className="card mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-heading-2 m-0">Enterprise AI Risk Score</h2>
            <p className="text-body-small mt-2">Composite score across all AI systems and jurisdictions</p>
          </div>
          <div className="text-center">
            <div className={`risk-score ${getRiskScoreClass(overallRiskScore)}`}>
              {overallRiskScore}
            </div>
            <div className="text-caption mt-2">Out of 100</div>
            <div className="status-indicator status-compliant mt-3">
              Acceptable Risk Level
            </div>
          </div>
        </div>
      </div>

      {/* Risk Breakdown Grid */}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
        {riskBreakdown.map((risk, index) => (
          <div key={index} className="metric-card">
            <div className="metric-value" style={{ fontSize: 'var(--text-2xl)' }}>
              {risk.score}
            </div>
            <div className="metric-label">{risk.category}</div>
            <div className={`metric-change ${risk.trend === 'improving' ? 'positive' : risk.trend === 'declining' ? 'negative' : ''}`}>
              {risk.change} vs last period
            </div>
          </div>
        ))}
      </div>

      {/* Compliance Status */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Regulatory Compliance Status</h3>
          <p className="card-description">Live compliance monitoring across key frameworks</p>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-4)' }}>
          {Object.entries(complianceStatus).map(([framework, data]) => (
            <div key={framework} className="flex justify-between items-center p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
              <div>
                <div className="text-body font-weight-medium">{framework}</div>
                <div className="text-body-small mt-1">Score: {data.score}/100</div>
              </div>
              <div className={`status-indicator ${getComplianceStatus(data.status)}`}>
                {data.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Risks by Department */}
      <div className="card mt-8">
        <div className="card-header">
          <h3 className="card-title">Top 5 AI Risks Requiring Attention</h3>
          <p className="card-description">Highest priority risks across departments and geographies</p>
        </div>
        
        <div className="space-y-4">
          {topRisks.map((risk, index) => (
            <div key={index} className="flex items-center justify-between p-4" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <div className={`status-indicator ${getSeverityClass(risk.severity)}`}>
                    {risk.severity}
                  </div>
                  <div>
                    <div className="text-body font-weight-medium">{risk.risk}</div>
                    <div className="text-body-small">{risk.department} • {risk.model} • {risk.geography}</div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-body-small font-weight-medium">{risk.impact}</div>
                <button className="btn btn-primary btn-sm mt-2" style={{ fontSize: 'var(--text-xs)', padding: 'var(--space-2) var(--space-3)' }}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ESG & Trust Metrics */}
      <div className="grid mt-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)' }}>
        <div className="card">
          <h4 className="text-heading-3 m-0 mb-6">ESG Impact Metrics</h4>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-body">Fairness Score</span>
              <span className="text-body font-weight-medium">{esgMetrics.fairnessScore}/100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Carbon Footprint</span>
              <span className="text-body font-weight-medium">{esgMetrics.carbonFootprint}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Compute Efficiency</span>
              <span className="text-body font-weight-medium metric-change positive">{esgMetrics.computeEfficiency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Bias Incidents (30d)</span>
              <span className="text-body font-weight-medium">{esgMetrics.biasIncidents}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Transparency Index</span>
              <span className="text-body font-weight-medium">{esgMetrics.transparencyIndex}/100</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h4 className="text-heading-3 m-0 mb-6">Trend Analysis</h4>
          <div className="text-center">
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-soft-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
              <div className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
                Risk trends visualization
                <br />
                (Chart component placeholder)
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h4 className="text-heading-3 m-0 mb-6">Quick Actions</h4>
          <div className="space-y-3">
            <button className="btn btn-primary w-full">Download Board Report</button>
            <button className="btn btn-secondary w-full">Schedule Risk Review</button>
            <button className="btn btn-secondary w-full">Export Compliance Data</button>
            <button className="btn btn-secondary w-full">Contact Legal Team</button>
          </div>
        </div>
      </div>

      {/* Footer Information */}
      <div className="mt-8 p-4" style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <div className="flex justify-between items-center">
          <div className="text-body-small">
            Last updated: {new Date().toLocaleString()} • Next automated scan: {new Date(Date.now() + 3600000).toLocaleString()}
          </div>
          <div className="flex gap-4">
            <span className="status-indicator status-compliant">Real-time monitoring active</span>
            <span className="text-body-small">
              <span style={{ color: 'var(--color-compliant-green)' }}>●</span> All critical systems monitored
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveOverview;