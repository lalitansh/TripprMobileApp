import { legacy_createStore as createStore, applyMiddleware, combineReducers } from 'redux';
import {thunk} from 'redux-thunk';
import logger from 'redux-logger';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage'; // use for React Native
import rootReducer from './reducer';

// Configure persist
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
//   whitelist: ['yourReducerKeyIfNeeded'], // optional, to specify what to persist
  timeout: 10000,
  blacklist: ['navigation', 'storedCredentials', 'errors'],
};

const reducer = combineReducers({
  rootReducer: rootReducer,
});

const persistedReducer = persistReducer(persistConfig, reducer);

// Middleware: thunk + logger
const middlewares = [thunk];

if (__DEV__) {
  middlewares.push(logger); // only add logger in development
}

// Create store
const store = createStore(
  persistedReducer,
  applyMiddleware(...middlewares)
);

// Create persistor
const persistor = persistStore(store);

export { store, persistor };
