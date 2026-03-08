import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Indian Rupee formatter - handles standard Indian numbering (₹3,45,200)
export function formatINR(amount: number): string {
  const absAmount = Math.abs(amount);
  const isNegative = amount < 0;
  
  // Handle whole numbers and decimals
  const parts = absAmount.toString().split('.');
  let integerPart = parts[0];
  const decimalPart = parts[1] ? '.' + parts[1].substring(0, 2) : '';
  
  // Indian number formatting: last 3 digits, then pairs of 2
  if (integerPart.length <= 3) {
    integerPart = integerPart;
  } else {
    const lastThree = integerPart.slice(-3);
    const remaining = integerPart.slice(0, -3);
    integerPart = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
  }
  
  const result = `₹${integerPart}${decimalPart}`;
  return isNegative ? `-${result}` : result;
}

// Format distance in kilometers
export function formatDistance(km: number): string {
  return `${km.toLocaleString('en-IN')} km`;
}

// Format speed in km/h
export function formatSpeed(speed: number): string {
  return `${speed.toLocaleString('en-IN')} km/h`;
}

// Format fuel consumption in km/L (standard for India)
export function formatFuelEfficiency(kmPerLiter: number): string {
  return `${kmPerLiter.toFixed(1)} km/L`;
}
