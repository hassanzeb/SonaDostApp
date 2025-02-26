import React from 'react';
import useCashCreditRatiosViewModel from '../../viewmodels/useCashCreditRatiosViewModel';
import CashCreditRatioView from '../../views/CashCreditRatioView';

const CashCreditRatio = () => {
  const {states} = useCashCreditRatiosViewModel();
  const {data} = states;
  return (
    <CashCreditRatioView
      data={data}
    />
  );
};
export default CashCreditRatio;
