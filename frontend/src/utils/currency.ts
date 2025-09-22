/**
 * Utility functions for formatting currency values in Philippine Peso (₱)
 */

/**
 * Format a number as Philippine Peso currency
 * @param amount - The amount to format
 * @param options - Optional formatting options
 * @returns Formatted peso string
 */
export const formatPeso = (
  amount: number, 
  options: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    showSymbol?: boolean;
  } = {}
): string => {
  const {
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    showSymbol = true
  } = options;

  const formattedNumber = amount.toLocaleString('en-PH', {
    minimumFractionDigits,
    maximumFractionDigits
  });

  return showSymbol ? `₱${formattedNumber}` : formattedNumber;
};

/**
 * Format a number as Philippine Peso without decimal places (for whole amounts)
 * @param amount - The amount to format
 * @returns Formatted peso string without decimals
 */
export const formatPesoWhole = (amount: number): string => {
  return formatPeso(amount, { 
    minimumFractionDigits: 0, 
    maximumFractionDigits: 0 
  });
};

/**
 * Format a number as Philippine Peso with exactly 2 decimal places
 * @param amount - The amount to format
 * @returns Formatted peso string with 2 decimal places
 */
export const formatPesoWithDecimals = (amount: number): string => {
  return formatPeso(amount, { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  });
};