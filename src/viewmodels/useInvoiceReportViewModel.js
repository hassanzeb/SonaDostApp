import {useState} from 'react';

const useInvoiceReportViewModel = () => {
  const [data, setData] = useState([
    {
      id: 1,
      orderNo: '2000619776',
      createdDate: '15-01-2025',
      product: 'Sona DAP',
      quantity: '10.000',
      location: 'Allahabad',
    },
    {
      id: 2,
      orderNo: '3000435742',
      createdDate: '15-01-2025',
      product: 'Sona Urea (P) Large 50kg',
      quantity: '30.000',
      location: 'Goth Machhi',
    },
    {
      id: 3,
      orderNo: '3000435742',
      createdDate: '15-01-2025',
      product: 'Sona Urea (NC) 50kg',
      quantity: '10.000',
      location: 'Goth Machhi',
    },
    {
      id: 4,
      orderNo: '3000435742',
      createdDate: '15-01-2025',
      product: 'Sona DAP',
      quantity: '15.000',
      location: 'Goth Machhi',
    },
  ]);
  const getF1Details = item => [
    {label: 'Invoice Number:', value: item.orderNo},
    {label: 'Date:', value: item.createdDate},
    {label: 'Product:', value: item.product},
    {label: 'Quantity:', value: item.quantity},
    {label: 'Plant/ Port/ Warehouse:', value: item.location},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };
  return {
    states: {
      data,
    },
    functions: {
      getF1Details,
      toggleAccordion,
    },
  };
};

export default useInvoiceReportViewModel;
