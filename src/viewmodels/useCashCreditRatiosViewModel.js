const useCashCreditRatiosViewModel = () => {
    const data = [
        {
            id: 1,
            value: '100.0',
            label: 'Cash Sale (MT)'
        },
        {
            id: 2,
            value: '0.0',
            label: 'Credit Sale (MT)'
        },
        {
            id: 3,
            value: '100:0',
            label: 'Cash Credit Ratios'
        }
    ]
  return {
    states: {
        data,
    },
 }
}

export default useCashCreditRatiosViewModel