import { Currency } from '../types';

export const formatNumber = (value: number): string =>
  value.toLocaleString('ka-GE');

export const formatPrice = (
  value: number,
  currency: Currency,
): string => {
  const formatted = formatNumber(value);
  return formatted;
};

export const onlyDigits = (input: string): string => input.replace(/\D+/g, '');
