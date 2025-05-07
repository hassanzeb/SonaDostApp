import React from 'react';
import AvailableQuotaForAllProductsView from '../../views/AvailableQuotaForAllProductsView';
import useAvailableQuotaForAllProductsViewModel from '../../viewmodels/useAvailableQuotaForAllProductsViewModel';

const AvailableQuotaForAllProducts = ({route}) => {
  const {states} = useAvailableQuotaForAllProductsViewModel({route});
  const {data, pieData, loading} = states;
  return (
    <AvailableQuotaForAllProductsView
      data={data}
      loading={loading}
      pieData={pieData}
    />
  );
};

export default AvailableQuotaForAllProducts;
