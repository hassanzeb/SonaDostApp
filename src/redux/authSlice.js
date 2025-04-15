import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: null,
  token: null,
  deviceName: null,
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
  },
});
export const {setUser, setToken, setDevieId, setDeviceName} = authSlice.actions;
export const authReducer = authSlice.reducer;
