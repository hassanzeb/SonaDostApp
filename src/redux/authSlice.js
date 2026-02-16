import {createSlice} from '@reduxjs/toolkit';
import {configData} from '../utils/config';

const initalState = {
  deviceId: null,
  user: null,
  deviceName: null,
  savedDate: null,
  showSplash: true,
  showSignupModal: false,
  biometrics: {
    id: null,
    password: configData.password,
    type: null,
    isBiometric: false,
  },
};
export const authSlice = createSlice({
  name: 'authSlice',
  initialState: initalState,
  reducers: {
    setUser: (state, action) => {
      console.log('👀 [setUser] CALLED WITH:', action.payload);
      state.user = action.payload;
    },
    setDevieId: (state, action) => {
      state.deviceId = action.payload;
    },
    setDeviceName: (state, action) => {
      state.deviceName = action.payload;
    },
    setBiometrics: (state, {payload}) => {
      state.biometrics = {
        ...state.biometrics,
        ...payload,
      };
    },
    setSavedData: (state, {payload}) => {
      state.savedDate = payload;
    },
    setShowSplash: (state, action) => {
      state.showSplash = action.payload;
    },
    setShowSignupModal: (state, action) => {
      state.showSignupModal = action.payload;
    },
  },
});
export const {
  setUser,
  setDevieId,
  setDeviceName,
  setBiometrics,
  setSavedData,
  setShowSplash,
  setShowSignupModal,
} = authSlice.actions;
export const authReducer = authSlice.reducer;
