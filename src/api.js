import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/quantity',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const convertUnit = async (value, unit, targetUnit, unitType) => {
  const response = await api.post('/convert', {
    value: parseFloat(value),
    unit,
    targetUnit,
    unitType,
  });
  return response.data;
};

export const performArithmetic = async (value1, unit1, value2, unit2, targetUnit, unitType, operation) => {
  const response = await api.post('/arithmetic', {
    value1: parseFloat(value1),
    unit1,
    value2: parseFloat(value2),
    unit2,
    targetUnit,
    unitType,
    operation,
  });
  return response.data;
};

export const UNIT_TYPES = {
  LENGTH: ['FEET', 'INCHES', 'YARDS', 'CENTIMETER'],
  WEIGHT: ['KILOGRAM', 'GRAM', 'POUND'],
  VOLUME: ['LITRE', 'MILLILITRE', 'GALLON'],
  TEMPERATURE: ['CELSIUS', 'FAHRENHEIT', 'KELVIN'],
};
