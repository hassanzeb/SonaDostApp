import React from 'react';
import useCashCreditRatiosViewModel from '../../viewmodels/useCashCreditRatiosViewModel';
import CashCreditRatioView from '../../views/CashCreditRatioView';

const CashCreditRatio = ({route}) => {
  const {states} = useCashCreditRatiosViewModel({route});
  const {data} = states;
  return <CashCreditRatioView data={data} route={route} />;
};
export default CashCreditRatio;
