import React, { useState } from 'react';
import ConverterForm from './components/ConverterForm';
import ArithmeticForm from './components/ArithmeticForm';

function App() {
  const [activeTab, setActiveTab] = useState('convert');

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Quantity Measurement</h1>
        <p className="subtitle">Premium unit conversion and arithmetic engine.</p>
      </header>

      <main className="glass-panel">
        <div className="tabs">
          <button 
            className={`tab-btn ${activeTab === 'convert' ? 'active' : ''}`}
            onClick={() => setActiveTab('convert')}
          >
            Conversion
          </button>
          <button 
            className={`tab-btn ${activeTab === 'arithmetic' ? 'active' : ''}`}
            onClick={() => setActiveTab('arithmetic')}
          >
            Arithmetic
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'convert' ? <ConverterForm /> : <ArithmeticForm />}
        </div>
      </main>
    </div>
  );
}

export default App;
