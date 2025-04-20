import React from 'react';
import SalesCurrentMonthView from '../../views/SalesCurrentMonthView';
import useSalesCurrenMonthViewModel from '../../viewmodels/useSalesCurrentMonthViewModel';

const SalesCurrentMonth = () => {
  const {states, functions} = useSalesCurrenMonthViewModel();
  const {data, header, loading} = states;
  const {returnSum} = functions;
  return (
    <SalesCurrentMonthView
      returnSum={returnSum}
      loading={loading}
      data={data}
      header={header}
    />
  );
};

export default SalesCurrentMonth;
