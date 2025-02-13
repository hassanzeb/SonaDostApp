import {configureStore, combineReducers} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore, createTransform} from 'redux-persist';
import {authReducer} from './authSlice';

const authTransform = createTransform(
  inboundState => {
    const {token, user, ...rest} = inboundState;
    return rest;
  },
  outboundState => {
    return outboundState;
  },
  {whitelist: ['auth']},
);

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  transforms: [authTransform],
};

const rootReducer = combineReducers({
  auth: authReducer,
});

export const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
