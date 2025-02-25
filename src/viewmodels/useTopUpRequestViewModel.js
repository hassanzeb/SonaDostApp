const useTopUpRequestViewModel = () => {
    const data = [
        {
          id: 1,
          requestId: '47392856103928471056',
          status: 'Unpaid',
          amount: '100,000',
        },
        {
          id: 2,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
        {
          id: 3,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
        {
          id: 4,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
        {
          id: 5,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
        {
          id: 6,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
        {
          id: 7,
          requestId: '47392856103928471056',
          status: 'Paid',
          amount: '520,000',
        },
      ];
  return {
    states: {
        data,
    },
  }
}

export default useTopUpRequestViewModel