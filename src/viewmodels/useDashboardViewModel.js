const useDashboardViewModel = () => {
  const data = [
    {count: 40, label: 'Pending Orders'},
    {
      count: '1,442',
      label: 'Balance Available',
      description: 'For Order Creation (PKR)',
    },
    {
      count: '4',
      showUnit: true,
      label: 'Order Generated',
      description: 'Total Orders Last 30 days',
    },

    {
      count: '4',
      label: 'Order Generated',
      description: 'Total Orders Last 60 days',
    },

    {
      count: '100:0',
      showUnit: true,
      label: 'Cash Vs. Credit',
      description: 'Ratios',
    },
  ];

  return {
    states: {
      data,
    },
  };
};
export default useDashboardViewModel;
