import React from 'react';
import SalesCurrentMonthView from '../../views/SalesCurrentMonthView';
import useSalesCurrenMonthViewModel from '../../viewmodels/useSalesCurrentMonthViewModel';

const SalesCurrentMonth = () => {
  const {states} = useSalesCurrenMonthViewModel();
  const {data, header} = states;
  return <SalesCurrentMonthView data={data} header={header} />;
};

export default SalesCurrentMonth;
