const useCashCreditRatiosViewModel = ({route}) => {
  const {data: routeData} = route.params || {};
  const splitCount = routeData.count.split(' : ');
  const data = [
    {
      id: 1,
      value: splitCount[0],
      label: 'Cash Sale (MT)',
    },
    {
      id: 2,
      value: splitCount[1],
      label: 'Credit Sale (MT)',
    },
    {
      id: 3,
      value: routeData.count,
      label: 'Cash Credit Ratios',
    },
  ];
  return {
    states: {
      data,
    },
  };
};

export default useCashCreditRatiosViewModel;
