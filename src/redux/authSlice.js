import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: null,
  token: null,
  deviceName: null,
  biometrics: {
    id: null,
    password: null,
    type: null,
    isBiometric: false,
  },
};
export const authSlice = createSlice({
  name: 'authSlice',
  initialState: initalState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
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
  },
});
export const {setUser, setToken, setDevieId, setDeviceName, setBiometrics} =
  authSlice.actions;
export const authReducer = authSlice.reducer;
