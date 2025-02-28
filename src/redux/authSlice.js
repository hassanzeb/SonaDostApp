import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  deviceId: null,
  user: {
    __metadata: {
      id: 'https://FFCPORTAL.FFC.COM.PK:8856/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2043l)',
      uri: 'https://FFCPORTAL.FFC.COM.PK:8856/sap/opu/odata/sap/ZSDADEALVERIF_SRV/ZSDADealVerif(2043l)',
      type: 'ZSDADEALVERIF_SRV.ZSDADealVerifType',
    },
    ROWID: '2043',
    CUSTCODE: '1007983',
    SDIST: 'MUL',
    NAME: 'Kissan Khad Dealer',
    ADDR: 'BAHAWALPUR BY PASS CHOWK, MULTAN, DISTRICT MULTAN',
    UUID: '41c19b9a34371b8d',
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
