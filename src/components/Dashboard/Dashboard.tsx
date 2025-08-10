import React from 'react';
import CandlestickChart from '../Chart/CandlestickChart';
import TradingPanel from './TradingPanel';
import useMarketData from '../../hooks/useMarketData';

const Dashboard = () => {
  const { marketData, loading, error } = useMarketData();

  if (loading) {
    return <div className="loading">Loading market data...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="dashboard">
      <div className="chart-container">
        <CandlestickChart 
          priceData={marketData.priceData}
          indicators={marketData.indicators}
        />
      </div>
      <div className="trading-panel">
        <TradingPanel />
      </div>
    </div>
  );
};

export default Dashboard;