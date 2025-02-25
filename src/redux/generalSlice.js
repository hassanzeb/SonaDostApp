import {createSlice} from '@reduxjs/toolkit';

const initalState = {
  topupreqModal: false,
  topupsuccessModal: false,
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
  },
});
export const {setModalState} = generalSlice.actions;
export const generalReducer = generalSlice.reducer;
