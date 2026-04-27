import React, { useState } from 'react';
import { convertUnit, UNIT_TYPES } from '../api';
import { ArrowRightLeft, RefreshCw } from 'lucide-react';

export default function ConverterForm() {
  const [unitType, setUnitType] = useState('LENGTH');
  const [value, setValue] = useState(1);
  const [unit, setUnit] = useState(UNIT_TYPES['LENGTH'][0]);
  const [targetUnit, setTargetUnit] = useState(UNIT_TYPES['LENGTH'][1]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTypeChange = (e) => {
    const type = e.target.value;
    setUnitType(type);
    setUnit(UNIT_TYPES[type][0]);
    setTargetUnit(UNIT_TYPES[type][1] || UNIT_TYPES[type][0]);
    setResult(null);
  };

  const handleConvert = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await convertUnit(value, unit, targetUnit, unitType);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Conversion failed. Please check your inputs and backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleConvert}>
      <div className="form-group">
        <label>Measurement Category</label>
        <select value={unitType} onChange={handleTypeChange}>
          {Object.keys(UNIT_TYPES).map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Value</label>
          <input 
            type="number" 
            value={value} 
            onChange={(e) => setValue(e.target.value)}
            step="any"
            required
          />
        </div>
        <div className="form-group">
          <label>From Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            {UNIT_TYPES[unitType].map(u => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>To Unit</label>
        <select value={targetUnit} onChange={(e) => setTargetUnit(e.target.value)}>
          {UNIT_TYPES[unitType].map(u => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? <RefreshCw className="animate-spin" /> : <ArrowRightLeft />}
        {loading ? 'Converting...' : 'Convert'}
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
