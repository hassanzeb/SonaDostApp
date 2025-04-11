import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: null,
  token: null,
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
  },
});
export const {setUser, setToken, setDevieId} = authSlice.actions;
export const authReducer = authSlice.reducer;
