import React from 'react';
import SalesProifleView from '../../views/SalesProfileView';
import useSalesProfileViewModel from '../../viewmodels/useSalesProfileViewModel';

const SalesProifle = () => {
  const {states} = useSalesProfileViewModel();
  const {data, header} = states;
  return <SalesProifleView header={header} data={data} />;
};

export default SalesProifle;
