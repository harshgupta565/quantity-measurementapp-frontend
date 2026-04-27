import React, { useState } from 'react';
import { performArithmetic, UNIT_TYPES } from '../api';
import { Calculator, RefreshCw } from 'lucide-react';

export default function ArithmeticForm() {
  const [unitType, setUnitType] = useState('LENGTH');
  
  const [value1, setValue1] = useState(1);
  const [unit1, setUnit1] = useState(UNIT_TYPES['LENGTH'][0]);
  
  const [value2, setValue2] = useState(1);
  const [unit2, setUnit2] = useState(UNIT_TYPES['LENGTH'][1] || UNIT_TYPES['LENGTH'][0]);
  
  const [operation, setOperation] = useState('ADD');
  const [targetUnit, setTargetUnit] = useState(UNIT_TYPES['LENGTH'][0]);
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Temperature does not support arithmetic in this backend
  const availableTypes = Object.keys(UNIT_TYPES).filter(t => t !== 'TEMPERATURE');

  const handleTypeChange = (e) => {
    const type = e.target.value;
    setUnitType(type);
    setUnit1(UNIT_TYPES[type][0]);
    setUnit2(UNIT_TYPES[type][1] || UNIT_TYPES[type][0]);
    setTargetUnit(UNIT_TYPES[type][0]);
    setResult(null);
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await performArithmetic(value1, unit1, value2, unit2, targetUnit, unitType, operation);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Arithmetic operation failed. Check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleCalculate}>
      <div className="form-group">
        <label>Measurement Category</label>
        <select value={unitType} onChange={handleTypeChange}>
          {availableTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Value 1</label>
          <input type="number" value={value1} onChange={(e) => setValue1(e.target.value)} step="any" required />
        </div>
        <div className="form-group">
          <label>Unit 1</label>
          <select value={unit1} onChange={(e) => setUnit1(e.target.value)}>
            {UNIT_TYPES[unitType].map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Operation</label>
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="ADD">Add (+)</option>
          <option value="SUBTRACT">Subtract (-)</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Value 2</label>
          <input type="number" value={value2} onChange={(e) => setValue2(e.target.value)} step="any" required />
        </div>
        <div className="form-group">
          <label>Unit 2</label>
          <select value={unit2} onChange={(e) => setUnit2(e.target.value)}>
            {UNIT_TYPES[unitType].map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Result Target Unit</label>
        <select value={targetUnit} onChange={(e) => setTargetUnit(e.target.value)}>
          {UNIT_TYPES[unitType].map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? <RefreshCw className="animate-spin" /> : <Calculator />}
        {loading ? 'Calculating...' : 'Calculate'}
      </button>

      {error && <div className="error-message">{error}</div>}

      {result !== null && (
        <div className="result-card">
          <div className="result-value">{result.result.toLocaleString(undefined, { maximumFractionDigits: 6 })}</div>
          <div className="result-label">{result.unit}</div>
        </div>
      )}
    </form>
  );
}
