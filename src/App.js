import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './styles/designSystem.css';

// Import all TRUSTGRID modules
import ExecutiveOverview from './components/ExecutiveOverview';
import RealTimeAuditDashboard from './components/RealTimeAuditDashboard';
import IncidentForensicsCenter from './components/IncidentForensicsCenter';
import BlockchainAuditPanel from './components/BlockchainAuditPanel';
import IntegrationControlPanel from './components/IntegrationControlPanel';
import PolicyAuthoringStudio from './components/PolicyAuthoringStudio';
import ModelLifecycleObservatory from './components/ModelLifecycleObservatory';
import AlertsEnforcementModule from './components/AlertsEnforcementModule';

/**
 * TRUSTGRID - Decentralized Ethical AI Audit Layer
 * Enterprise-grade AI governance platform for government and enterprise
 */

const Navigation = () => {
  const location = useLocation();
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const navigationSections = [
    {
      title: 'Executive Dashboard',
      items: [
        { 
          path: '/', 
          name: 'Risk Overview', 
          icon: '📊',
          description: 'Board-ready compliance status'
        }
      ]
    },
    {
      title: 'Real-Time Operations',
      items: [
        { 
          path: '/audit', 
          name: 'Live Audit Dashboard', 
          icon: '🔍',
          description: 'Continuous monitoring'
        },
        { 
          path: '/alerts', 
          name: 'Alerts & Enforcement', 
          icon: '🚨',
          description: 'Automated response'
        }
      ]
    },
    {
      title: 'Investigations',
      items: [
        { 
          path: '/incidents', 
          name: 'Incident Forensics', 
          icon: '🔬',
          description: 'Root cause analysis'
        },
        { 
          path: '/blockchain', 
          name: 'Blockchain Audit', 
          icon: '⛓️',
          description: 'Immutable evidence'
        }
      ]
    },
    {
      title: 'Governance',
      items: [
        { 
          path: '/policy', 
          name: 'Policy Studio', 
          icon: '📜',
          description: 'Ethics to code'
        },
        { 
          path: '/models', 
          name: 'Model Observatory', 
          icon: '🧠',
          description: 'Lifecycle management'
        },
        { 
          path: '/integration', 
          name: 'Integration Panel', 
          icon: '🔗',
          description: 'MLOps control'
        }
      ]
    }
  ];

  return (
    <nav className="nav-sidebar">
      {/* TRUSTGRID Logo & Branding */}
      <div className="mb-8">
        <div className="text-2xl font-weight-bold mb-2" style={{ color: 'white' }}>
          TRUSTGRID
        </div>
        <div className="text-body-small" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
          AI Governance Platform
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-compliant-green)' }}></div>
          <span className="text-body-small" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            All systems operational
          </span>
        </div>
      </div>

      {/* Navigation Sections */}
      {navigationSections.map((section, index) => (
        <div key={index} className="nav-section">
          <div className="nav-section-title">{section.title}</div>
          {section.items.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="text-lg">{item.icon}</span>
              <div>
                <div className="text-body">{item.name}</div>
                <div className="text-xs" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                  {item.description}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ))}

      {/* System Controls */}
      <div className="nav-section">
        <div className="nav-section-title">System</div>
        <button 
          className="nav-item w-full text-left"
          onClick={toggleTheme}
        >
          <span className="text-lg">{theme === 'dark' ? '☀️' : '🌙'}</span>
          <div>
            <div className="text-body">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</div>
            <div className="text-xs" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
              Toggle interface theme
            </div>
          </div>
        </button>
      </div>

      {/* Footer Info */}
      <div className="mt-auto pt-6" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <div className="text-xs" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
          Version 2.4.1<br />
          Last update: {new Date().toLocaleDateString()}<br />
          © 2024 TRUSTGRID
        </div>
      </div>
    </nav>
  );
};

const MainContent = () => {
  return (
    <main style={{ marginLeft: '280px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Routes>
        <Route path="/" element={<ExecutiveOverview />} />
        <Route path="/audit" element={<RealTimeAuditDashboard />} />
        <Route path="/incidents" element={<IncidentForensicsCenter />} />
        <Route path="/blockchain" element={<BlockchainAuditPanel />} />
        <Route path="/integration" element={<IntegrationControlPanel />} />
        <Route path="/policy" element={<PolicyAuthoringStudio />} />
        <Route path="/models" element={<ModelLifecycleObservatory />} />
        <Route path="/alerts" element={<AlertsEnforcementModule />} />
      </Routes>
    </main>
  );
};

function App() {
  // Initialize dark mode theme
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <Router>
      <div className="app" style={{ display: 'flex', minHeight: '100vh' }}>
        <Navigation />
        <MainContent />
      </div>
    </Router>
  );
}

export default App;
