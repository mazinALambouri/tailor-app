import { Unit } from '../types';

export const convertUnit = (value: number, from: Unit, to: Unit): number => {
  if (from === to) return value;
  if (from === 'CM' && to === 'INCHES') {
    return value / 2.54;
  }
  return value * 2.54;
};

export const formatPrice = (price: number): string => {
  return `${price.toFixed(2)} OMR`;
};

export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
