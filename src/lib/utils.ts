/**
 * Formats a number as a price string with the specified currency symbol
 * @param price - The price to format
 * @param currency - The currency symbol to use (default: '$')
 * @returns Formatted price string
 */
export function formatPrice(price: number | null | undefined, currency: string = '$'): string {
  if (price === null || price === undefined) {
    return '';
  }
  
  return `${currency}${price.toFixed(2)}`;
}

/**
 * Calculates the discount percentage between original and current price
 * @param originalPrice - The original price
 * @param currentPrice - The current price
 * @returns Discount percentage as a string with % symbol
 */
export function calculateDiscount(originalPrice: number, currentPrice: number): string {
  if (!originalPrice || !currentPrice || originalPrice <= currentPrice) {
    return '';
  }
  
  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  return `${discount}% off`;
}

/**
 * Truncates a string to a specified length and adds ellipsis if needed
 * @param str - The string to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated string
 */
export function truncateString(str: string, maxLength: number): string {
  if (!str || str.length <= maxLength) {
    return str;
  }
  
  return `${str.substring(0, maxLength)}...`;
}