import React from 'react';
import { InventoryProvider } from './context/InventoryContext';
import { ProductsProvider } from './context/ProductsContext';
import { SalesProvider } from './context/SalesContext';
import { DamagedProvider } from './context/DamagedContext';
import App from './App';
import './index.css';
import ReactDOM from 'react-dom/client';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <InventoryProvider>
      <ProductsProvider>
        <SalesProvider>
          <DamagedProvider>
            <App />
          </DamagedProvider>
        </SalesProvider>
      </ProductsProvider>
    </InventoryProvider>
  </React.StrictMode>
);
