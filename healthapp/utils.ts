// Validate number
export const isNotNumber = (argument: any): boolean =>
  isNaN(Number(argument));

// Validate positives values
export const isNotPositive = (argument: any): boolean =>
    argument < 0;