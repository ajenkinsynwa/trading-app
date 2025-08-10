import axios from 'axios';
import { config } from '../config';

const API_KEY = config.ALPHA_VANTAGE_API_KEY;
const BASE_URL = 'https://www.alphavantage.co/query';

export interface StockData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const fetchHistoricalData = async (symbol: string = 'SPY'): Promise<StockData[]> => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'TIME_SERIES_DAILY',
        symbol,
        outputsize: 'compact', // Returns the latest 100 data points
        apikey: API_KEY,
      },
    });

    const timeSeriesData = response.data['Time Series (Daily)'];
    
    return Object.entries(timeSeriesData).map(([date, values]: [string, any]) => ({
      date,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseFloat(values['5. volume']),
    }));
  } catch (error) {
    console.error('Error fetching historical data:', error);
    throw error;
  }
};

export const fetchRealTimeData = async (symbol: string = 'SPY'): Promise<StockData | null> => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol,
        apikey: API_KEY,
      },
    });

    const quote = response.data['Global Quote'];
    
    if (!quote) {
      return null;
    }

    return {
      date: quote['07. latest trading day'],
      open: parseFloat(quote['02. open']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      close: parseFloat(quote['05. price']),
      volume: parseFloat(quote['06. volume']),
    };
  } catch (error) {
    console.error('Error fetching real-time data:', error);
    throw error;
  }
};

// For intraday data (1min, 5min, 15min, 30min, 60min)
export const fetchIntradayData = async (
  symbol: string = 'SPY',
  interval: '1min' | '5min' | '15min' | '30min' | '60min' = '15min'
): Promise<StockData[]> => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'TIME_SERIES_INTRADAY',
        symbol,
        interval,
        outputsize: 'compact',
        apikey: API_KEY,
      },
    });

    const timeSeriesKey = `Time Series (${interval})`;
    const timeSeriesData = response.data[timeSeriesKey];
    
    return Object.entries(timeSeriesData).map(([date, values]: [string, any]) => ({
      date,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseFloat(values['5. volume']),
    }));
  } catch (error) {
    console.error('Error fetching intraday data:', error);
    throw error;
  }
};
