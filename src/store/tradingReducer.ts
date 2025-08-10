import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Trade {
  type: 'BUY' | 'SELL';
  price: number;
  timestamp: string;
  profit?: number;
}

interface TradingState {
  currentSignal: 'BUY' | 'SELL' | 'HOLD';
  trades: Trade[];
  winRatio: number;
  marketData: {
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
  };
}

const initialState: TradingState = {
  currentSignal: 'HOLD',
  trades: [],
  winRatio: 0,
  marketData: {
    priceData: [],
    indicators: {
      sma10: [],
      sma50: []
    }
  }
};

const tradingSlice = createSlice({
  name: 'trading',
  initialState,
  reducers: {
    setSignal(state, action: PayloadAction<'BUY' | 'SELL' | 'HOLD'>) {
      state.currentSignal = action.payload;
    },
    addTrade(state, action: PayloadAction<Trade>) {
      state.trades.push(action.payload);
      
      // Calculate win ratio
      const profitableTrades = state.trades.filter(
        trade => trade.profit !== undefined && trade.profit > 0
      );
      state.winRatio = (profitableTrades.length / state.trades.length) * 100;
    },
    updateMarketData(state, action: PayloadAction<TradingState['marketData']>) {
      state.marketData = action.payload;
    }
  }
});

export const { setSignal, addTrade, updateMarketData } = tradingSlice.actions;
export const tradingReducer = tradingSlice.reducer;
