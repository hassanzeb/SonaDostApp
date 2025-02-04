import React from 'react';
import SalesPreviousYearView from '../../views/SalesPreviousYearView';
import useSalesPreviousYearView from '../../viewmodels/useSalesPreviousYearView';

const SalesPreviousYear = () => {
  const {states} = useSalesPreviousYearView();
  const {data, header} = states;
  return <SalesPreviousYearView data={data} header={header} />;
};
export default SalesPreviousYear;
