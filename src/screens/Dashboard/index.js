import React from 'react';
import DashboardView from '../../views/DashboardView';
import useDashboardViewModel from '../../viewmodels/useDashboardViewModel';

const Dashboard = () => {
  const {states, functions} = useDashboardViewModel();
  const {data, barData, loading} = states;
  const {onPressMenu} = functions;
  return (
    <DashboardView
      loading={loading}
      barData={barData}
      onPressMenu={onPressMenu}
      data={data}
    />
  );
};
export default Dashboard;
