import React, {useState} from 'react';

const useInvoiceCancellationViewModel = () => {
  const [data, setData] = useState([]);
  const getDetails = item => [
    {label: 'Order Number:', value: item.orderNumber},
    {label: 'Location:', value: item.location},
    {label: 'Created Date:', value: item.createdDate},
    {label: 'Quantity:', value: item.quantity},
    {label: 'Issued Date:', value: item.issuedDate},
    {label: 'Read:', value: item.read, isBold: true},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...newOrdersData];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setnewOrdersData(temp);
  };
  return {
    states: {
      data,
    },
    functions: {
      getDetails,
      toggleAccordion,
    },
  };
};

export default useInvoiceCancellationViewModel;
