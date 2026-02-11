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
    <div style={{ display: 'flex', width: '100%' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main style={{
        flex: 1,
        padding: '2rem 3rem',
        overflowY: 'auto',
        height: '100vh'
      }}>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
