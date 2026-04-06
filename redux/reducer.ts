import { combineReducers, Reducer } from 'redux';
import commonReducer from './commonReducer';

// Define the state type for the root reducer
export interface RootState {
  commonReducer: ReturnType<typeof commonReducer>;
}

// Update the appReducer type
const appReducer: Reducer<RootState> = combineReducers({
  commonReducer,
});

// Specify the action type if needed, or use a generic type
const rootReducer: Reducer<RootState> = (state, action) => appReducer(state, action);

export default rootReducer;