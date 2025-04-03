import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: {
    __metadata: {
      id: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
      uri: 'http://ffcportal.ffc.com.pk:8853/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2040l)',
      type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
    },
    TYPE: 'SALES',
    ROWID: '2040',
    CUSTCODE: '1007983',
    SDIST: 'MUL',
    NAME: 'Kissan Khad Dealer',
    ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
    UUID: '010cc6d23d09b124',
  },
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
