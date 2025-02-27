import {useState} from 'react';

const useOrderSummaryViewModel = () => {
  const [orderData, setOrderData] = useState([
    {
      id: 1,
      orderType: 'Cash',
      product: 'SONA UREA',
      quantity: '100',
      price: '11800',
      location: 'Plant',
      deliveryType: 'Company Carriage',
    },
    {
      id: 2,
      orderType: 'Cash',
      product: 'Sona DAP & FFC DAP',
      quantity: '200',
      price: '8000',
      location: 'Plant',
      deliveryType: 'Company Carriage',
    },
  ]);
  let orderDetails = [
    {label: 'Order Type:', value: orderData?.orderType ?? '--'},
    {
      label: 'Product:',
      value: orderData?.product ?? '--',
    },
    {label: 'Quantity(BAG):', value: orderData?.quantity ?? '--'},
    {label: 'price', value: orderData?.price ?? '--'},
    {label: 'Location:', value: orderData?.location ?? '--'},
    {label: 'Delivery Type:', value: orderData?.deliveryType ?? '--'},
    ...(orderData?.deliveryType === 'ownCarriage'
      ? [
          {
            label: 'Issuing Store:',
            value: orderData.issuingStore,
          },
        ]
      : []),
    {label: 'Grand Total', value: orderData.total ?? '--', isBold: true},
  ];

  const [fiData, setfiData] = useState([
    {id: 1, orderType: 'Cash', doc: '12.12.2020', amount: '124,000'},
    {id: 2, orderType: 'Cheque', doc: '12.12.2020', amount: '124,000'},
    {id: 3, orderType: 'Transfer', doc: '12.12.2020', amount: '124,000'},
  ]);
  const fiDetails = item => [
    {label: 'Instrument:', value: item?.orderType},
    {label: 'Doc Date:', value: item?.doc},
    {label: 'Amount:', value: item?.amount},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...fiData];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setOrderData(temp);
  };

  return {
    states: {
      fiData,
      orderDetails,
    },
    functions: {
      toggleAccordion,
      fiDetails,
    },
  };
};

export default useOrderSummaryViewModel;
