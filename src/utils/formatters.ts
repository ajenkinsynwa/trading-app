// src/utils/formatters.ts

export const formatCurrency = (value: number): string => {
    return `$${value.toFixed(2)}`;
};

export const formatDate = (date: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
};

export const formatPercentage = (value: number): string => {
    return `${(value * 100).toFixed(2)}%`;
};