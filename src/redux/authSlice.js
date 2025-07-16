import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: null,
  deviceName: null,
  savedDate: null,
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
  },
});
export const {setUser, setDevieId, setDeviceName, setBiometrics, setSavedData} =
  authSlice.actions;
export const authReducer = authSlice.reducer;
