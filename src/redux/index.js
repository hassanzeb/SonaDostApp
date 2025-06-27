import {configureStore, combineReducers} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore, createTransform} from 'redux-persist';
import {authReducer} from './authSlice';
import {generalReducer} from './generalSlice';

const generalTransform = createTransform(
  inboundState => {
    const {topupreqModal, topupsuccessModal, ...rest} = inboundState;
    return rest;
  },
  outboundState => outboundState,
  {whitelist: ['general']},
);

const authTransform = createTransform(
  inboundState => {
    const {user, ...rest} = inboundState;
    return rest;
  },
  outboundState => outboundState,
  {whitelist: ['auth']},
);

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  transforms: [generalTransform, authTransform],
};

const rootReducer = combineReducers({
  auth: authReducer,
  general: generalReducer,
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
