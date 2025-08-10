// src/store/actions.ts

export const FETCH_PRICE_DATA = 'FETCH_PRICE_DATA';
export const SET_TRADING_SIGNAL = 'SET_TRADING_SIGNAL';
export const SIMULATE_TRADE = 'SIMULATE_TRADE';

export const fetchPriceData = (data: any) => ({
    type: FETCH_PRICE_DATA,
    payload: data,
});

export const setTradingSignal = (signal: string) => ({
    type: SET_TRADING_SIGNAL,
    payload: signal,
});

export const simulateTrade = (tradeDetails: any) => ({
    type: SIMULATE_TRADE,
    payload: tradeDetails,
});