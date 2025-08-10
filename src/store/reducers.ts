import { combineReducers } from 'redux';
import { tradingReducer } from './tradingReducer';

const rootReducer = combineReducers({
    trading: tradingReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;