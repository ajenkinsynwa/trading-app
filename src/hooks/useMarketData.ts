import { useState, useEffect } from 'react';
import axios from 'axios';
import { calculateSMA } from '../utils/calculations';

interface MarketData {
  priceData: Array<{
    time: string;
    open: number;
    high: number;
    low: number;
    close: number;
  }>;
  indicators: {
    sma10: number[];
    sma50: number[];
  };
}

const useMarketData = () => {
  const [marketData, setMarketData] = useState<MarketData>({
    priceData: [],
    indicators: {
      sma10: [],
      sma50: []
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // For demo purposes, generating sample data
        const sampleData = Array.from({ length: 100 }, (_, i) => ({
          time: new Date(2025, 0, i + 1).toISOString().split('T')[0],
          open: 400 + Math.random() * 50,
          high: 400 + Math.random() * 50,
          low: 400 + Math.random() * 50,
          close: 400 + Math.random() * 50
        }));

        // Calculate indicators
        const closePrices = sampleData.map(data => data.close);
        const sma10 = calculateSMA(closePrices, 10);
        const sma50 = calculateSMA(closePrices, 50);

        setMarketData({
          priceData: sampleData,
          indicators: {
            sma10,
            sma50
          }
        });
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch market data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { marketData, loading, error };
};

export default useMarketData;
