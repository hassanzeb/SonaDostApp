import React from 'react';
import DashboardView from '../../views/DashboardView';
import useDashboardViewModel from '../../viewmodels/useDashboardViewModel';

const Dashboard = () => {
  const {states} = useDashboardViewModel();
  const {data} = states;

  return <DashboardView data={data}/>;
};
export default Dashboard;
