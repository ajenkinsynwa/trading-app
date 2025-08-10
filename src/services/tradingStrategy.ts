// src/services/tradingStrategy.ts

export interface TradeSignal {
    type: 'Buy' | 'Sell' | 'Hold';
    date: string;
}

export function calculateSMA(data: number[], period: number): number[] {
    const sma: number[] = [];
    for (let i = 0; i <= data.length - period; i++) {
        const slice = data.slice(i, i + period);
        const average = slice.reduce((acc, val) => acc + val, 0) / period;
        sma.push(average);
    }
    return sma;
}

export function generateTradeSignals(prices: number[], shortPeriod: number, longPeriod: number): TradeSignal[] {
    const shortSMA = calculateSMA(prices, shortPeriod);
    const longSMA = calculateSMA(prices, longPeriod);
    const signals: TradeSignal[] = [];

    for (let i = 1; i < shortSMA.length; i++) {
        if (shortSMA[i] > longSMA[i - 1] && shortSMA[i - 1] <= longSMA[i - 1]) {
            signals.push({ type: 'Buy', date: new Date().toISOString() });
        } else if (shortSMA[i] < longSMA[i - 1] && shortSMA[i - 1] >= longSMA[i - 1]) {
            signals.push({ type: 'Sell', date: new Date().toISOString() });
        } else {
            signals.push({ type: 'Hold', date: new Date().toISOString() });
        }
    }

    return signals;
}