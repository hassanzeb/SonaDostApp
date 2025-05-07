import React from 'react';
import SalesOfficerDashboardView from '../../views/SalesOfficerDashboardView';
import useSalesOfficerDashboardViewModel from '../../viewmodels/useSalesOfficerDashboardViewModel';

const SalesOfficerDashboard = () => {
  const {states, functions} = useSalesOfficerDashboardViewModel();
  const {
    data,
    newOrderData,
    approvedData,
    allocatedQuotaData,
    usedQuotaData,
    productWiseData,
    salesPieData,
    user,
    loading,
  } = states;
  const {onPressTile, onPressDrawer, onPressBar} = functions;
  return (
    <SalesOfficerDashboardView
      data={data}
      newOrderData={newOrderData}
      approvedData={approvedData}
      usedQuotaData={usedQuotaData}
      allocatedQuotaData={allocatedQuotaData}
      productWiseData={productWiseData}
      salesPieData={salesPieData}
      onPressTile={onPressTile}
      onPressDrawer={onPressDrawer}
      onPressBar={onPressBar}
      user={user}
      loading={loading}
    />
  );
};

export default SalesOfficerDashboard;
