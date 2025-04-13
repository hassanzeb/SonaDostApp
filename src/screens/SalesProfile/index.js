import React from 'react';
import SalesProifleView from '../../views/SalesProfileView';
import useSalesProfileViewModel from '../../viewmodels/useSalesProfileViewModel';

const SalesProifle = () => {
  const {states, functions} = useSalesProfileViewModel();
  const {data, header, loading} = states;
  const {retrnSalesCountForMonthAndYear} = functions;

  return (
    <SalesProifleView
      retrnSalesCountForMonthAndYear={retrnSalesCountForMonthAndYear}
      loading={loading}
      header={header}
      data={data}
    />
  );
};

export default SalesProifle;
