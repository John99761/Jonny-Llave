import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import Inventory from './components/Inventory/Inventory';
import Sales from './components/Sales/Sales';
import Damaged from './components/Damaged/Damaged';
import Products from './components/Products/Products';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'products': return <Products />;
      case 'sales': return <Sales />;
      case 'damaged': return <Damaged />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-container" style={{
      display: 'flex',
      flexDirection: 'row',
      width: '100%',
      minHeight: '100vh'
    }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main style={{
        flex: 1,
        padding: 'var(--padding-container, 2rem 3rem)',
        overflowY: 'auto',
        height: '100vh',
        width: '100%'
      }}>
        {renderContent()}
      </main>
      <style>{`
        @media (max-width: 768px) {
          .app-container {
            flex-direction: column !important;
          }
          main {
            height: auto !important;
            padding-bottom: 80px !important; /* Space for mobile nav */
          }
        }
      `}</style>
    </div>
  );
};

export default App;
