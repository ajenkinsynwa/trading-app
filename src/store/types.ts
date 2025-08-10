// src/store/types.ts

export interface TradeSignal {
    type: 'Buy' | 'Sell' | 'Hold';
    price: number;
    timestamp: string;
}

export interface MarketData {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

export interface State {
    signals: TradeSignal[];
    marketData: MarketData[];
    loading: boolean;
    error: string | null;
}