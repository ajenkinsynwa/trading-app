import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import 'chart.js/auto';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface CandlestickChartProps {
  priceData: Array<{ time: string; open: number; high: number; low: number; close: number }>;
  indicators: {
    sma10: number[];
    sma50: number[];
  };
}

const CandlestickChart = ({ priceData, indicators }: CandlestickChartProps) => {
  const chartData = {
    labels: priceData.map(data => data.time),
    datasets: [
      {
        label: 'Price',
        data: priceData.map(data => data.close),
        fill: false,
        borderColor: '#2196f3',
        tension: 0.1
      },
      {
        label: '10-day SMA',
        data: indicators.sma10,
        fill: false,
        borderColor: '#4caf50',
        tension: 0.1
      },
      {
        label: '50-day SMA',
        data: indicators.sma50,
        fill: false,
        borderColor: '#f44336',
        tension: 0.1
      }
    ]
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'S&P 500 Price Chart'
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Date'
        }
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Price'
        }
      }
    }
  };

  return <Line data={chartData} options={options} />;
};

export default CandlestickChart;