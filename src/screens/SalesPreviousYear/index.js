import React from 'react';
import SalesPreviousYearView from '../../views/SalesPreviousYearView';
import useSalesPreviousYearView from '../../viewmodels/useSalesPreviousYearView';

const SalesPreviousYear = () => {
  const {states, functions} = useSalesPreviousYearView();
  const {data, header, loading} = states;
  const {retrnSalesCountForMonthAndYear} = functions;

  return (
    <SalesPreviousYearView
      retrnSalesCountForMonthAndYear={retrnSalesCountForMonthAndYear}
      loading={loading}
      header={header}
      data={data}
    />
  );
};

export default SalesPreviousYear;
