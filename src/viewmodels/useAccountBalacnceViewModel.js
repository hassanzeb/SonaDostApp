const useAccountBalacnceViewModel = () => {
  const headers = [
    {key: 'fiName', name: 'FI Type'},
    {key: 'fiNumber', name: 'FI Number'},
    {key: 'date', name: 'Date'},
    {key: 'amountRs', name: 'Amount (Rs)'},
  ];

  const data = [
    {fiName: 'CDS', fiNumber: '411255', date: '15-01-25', amountRs: '1,441'},
    {fiName: 'CDS', fiNumber: '411255', date: '15-01-25', amountRs: '1,441'},
    {fiName: 'CDS', fiNumber: '411255', date: '15-01-25', amountRs: '1,441'},
  ];

  return {
    states: {
      headers,
      data,
    },
  };
};

export default useAccountBalacnceViewModel;
