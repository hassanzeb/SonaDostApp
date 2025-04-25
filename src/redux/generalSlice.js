import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  topupreqModal: false,
  topupsuccessModal: false,
  showErrorModal: false,
  errorMessage: null,
  balances: null,
  allowNavigation: {
    topup: true,
    orderRequest: true,
    orderGeneration: true,
  },
};
export const generalSlice = createSlice({
  name: 'generalSlice',
  initialState: initalState,
  reducers: {
    setModalState: (state, {payload}) => {
      if (payload.type === 'topup') {
        state.topupreqModal = payload.show;
      } else {
        state.topupsuccessModal = payload.show;
      }
    },
    setErrorModal: (state, {payload}) => {
      state.showErrorModal = payload?.show;
      if (payload?.message) {
        state.errorMessage = payload.message;
      }
    },
    setBalances: (state, {payload}) => {
      state.balances = payload;
    },
    setAllowNavigation: (state, payload) => {
      state.allowNavigation = {
        ...state.allowNavigation,
        ...payload,
      };
    },
  },
});
export const {setModalState, setErrorModal, setBalances, setAllowNavigation} =
  generalSlice.actions;
export const generalReducer = generalSlice.reducer;
