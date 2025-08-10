import React, { useState } from 'react';

interface TradeHistory {
  type: 'BUY' | 'SELL';
  price: number;
  timestamp: string;
  profit?: number;
}

const TradingPanel = () => {
  const [trades, setTrades] = useState<TradeHistory[]>([]);
  const [winRatio, setWinRatio] = useState<number>(0);
  const [signal, setSignal] = useState<'BUY' | 'SELL' | 'HOLD'>('HOLD');

  const calculateWinRatio = (tradeHistory: TradeHistory[]) => {
    const profitableTrades = tradeHistory.filter(trade => trade.profit !== undefined && trade.profit > 0);
    return (profitableTrades.length / tradeHistory.length) * 100 || 0;
  };

  const simulateTrade = (action: 'BUY' | 'SELL' | 'HOLD') => {
    if (action === 'HOLD') {
      setSignal(action);
      return;
    }

    const newTrade: TradeHistory = {
      type: action,
      price: Math.random() * 100 + 400, // Simulated price between 400-500
      timestamp: new Date().toISOString()
    };

    if (trades.length > 0 && trades[trades.length - 1].type !== action) {
      const lastTrade = trades[trades.length - 1];
      newTrade.profit = action === 'SELL' 
        ? newTrade.price - lastTrade.price
        : undefined;
    }

    const updatedTrades = [...trades, newTrade];
    setTrades(updatedTrades);
    setWinRatio(calculateWinRatio(updatedTrades));
    setSignal(action);
  };

  return (
    <div className="trading-panel">
      <div className="trading-stats">
        <h3>Trading Statistics</h3>
        <div className="stat-item">
          <label>Current Signal:</label>
          <span className={signal.toLowerCase()}>{signal}</span>
        </div>
        <div className="stat-item">
          <label>Win Ratio:</label>
          <span>{winRatio.toFixed(2)}%</span>
        </div>
        <div className="stat-item">
          <label>Total Trades:</label>
          <span>{trades.length}</span>
        </div>
      </div>
      
      <div className="action-buttons">
        <button 
          onClick={() => simulateTrade('BUY')}
          className={signal === 'BUY' ? 'active' : ''}
        >
          Buy
        </button>
        <button 
          onClick={() => simulateTrade('SELL')}
          className={signal === 'SELL' ? 'active' : ''}
        >
          Sell
        </button>
        <button 
          onClick={() => simulateTrade('HOLD')}
          className={signal === 'HOLD' ? 'active' : ''}
        >
          Hold
        </button>
      </div>
      
      <div className="trade-history">
        <h3>Trade History</h3>
        <div className="trade-list">
          {trades.map((trade, index) => (
            <div key={index} className={`trade-item ${trade.type.toLowerCase()}`}>
              <span>{trade.type}</span>
              <span>${trade.price.toFixed(2)}</span>
              <span>{new Date(trade.timestamp).toLocaleDateString()}</span>
              {trade.profit !== undefined && (
                <span className={trade.profit > 0 ? 'profit' : 'loss'}>
                  ${trade.profit.toFixed(2)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TradingPanel;