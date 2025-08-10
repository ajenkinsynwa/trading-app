export {};

/**
 * Calculates Simple Moving Average (SMA) for a given period
 */
export const calculateSMA = (data: number[], period: number): number[] => {
  const sma: number[] = [];
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      sma.push(NaN);
      continue;
    }
    
    const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
    sma.push(sum / period);
  }
  
  return sma;
};

/**
 * Checks for SMA crossover signals
 */
export const checkCrossoverSignal = (
  shortSMA: number[],
  longSMA: number[],
  currentIndex: number
): 'BUY' | 'SELL' | 'HOLD' => {
  if (currentIndex < 1) return 'HOLD';
  
  const prevShort = shortSMA[currentIndex - 1];
  const prevLong = longSMA[currentIndex - 1];
  const currShort = shortSMA[currentIndex];
  const currLong = longSMA[currentIndex];
  
  if (prevShort <= prevLong && currShort > currLong) {
    return 'BUY';
  }
  
  if (prevShort >= prevLong && currShort < currLong) {
    return 'SELL';
  }
  
  return 'HOLD';
};

/**
 * Calculates trading statistics
 */
export const calculateTradingStats = (trades: Array<{ profit?: number }>) => {
  const profitableTrades = trades.filter(trade => trade.profit !== undefined && trade.profit > 0);
  const totalTrades = trades.length;
  
  return {
    winRatio: totalTrades > 0 ? (profitableTrades.length / totalTrades) * 100 : 0,
    totalTrades,
    profitableTrades: profitableTrades.length,
  };
};

/**
 * Calculates price changes as percentages
 */
export const calculatePriceChange = (currentPrice: number, previousPrice: number): number => {
    if (!previousPrice) return 0;
    return (
        ((currentPrice - previousPrice) / previousPrice) * 100
    );
};