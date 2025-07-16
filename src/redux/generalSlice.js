import {createSlice} from '@reduxjs/toolkit';

export const initalState = {
  topupreqModal: false,
  topupsuccessModal: false,
  showErrorModal: false,
  errorMessage: null,
  balances: null,
  allowNavigation: {
    So: null,
    SoReq: null,
    TopUp: null,
  },
};
export const generalSlice = createSlice({
  name: 'generalSlice',
  initialState: initalState,
  reducers: {
    resetGeneralSlice: () => initalState,
    setModalState: (state, {payload}) => {
      if (payload.type === 'topup') {
        state.topupreqModal = payload.show;
      } else {
        state.topupsuccessModal = payload.show;
      }
    },
    setErrorModal: (state, {payload}) => {
      state.showErrorModal = payload?.show;
      if (payload?.message !== null) {
        state.errorMessage = payload.message;
      }
    },
    setBalances: (state, {payload}) => {
      state.balances = payload;
    },
    setAllowNavigation: (state, {payload}) => {
      state.allowNavigation = {
        ...payload,
      };
    },
  },
});
export const {
  setModalState,
  setErrorModal,
  setBalances,
  setAllowNavigation,
  resetData,
  resetGeneralSlice,
} = generalSlice.actions;
export const generalReducer = generalSlice.reducer;
