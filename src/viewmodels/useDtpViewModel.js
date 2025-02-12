import {useState} from 'react';

const useDtpViewModel = () => {
  const [data, setData] = useState([
    {
      id: 1,
      effDate: '01-01-2025',
      product: 'Sona Urea (P) 50KG',
      title: 'Sona Urea (P) 50KG',
      price: '4,285.688',
    },
    {
      id: 2,
      product: 'Sona Urea (P) 25KG',
      title: 'Sona Urea (P) 25KG',
      effDate: '01-01-2025',
      price: '4,285.688',
    },
    {
      id: 3,
      product: 'Sona Urea Zinc 50KG',
      title: 'Sona Urea Zinc 50KG',
      effDate: '01-01-2025',
      price: '4,285.688',
    },
    {
      id: 4,
      product: 'FFC DAP 50KG',
      title: 'FFC DAP 50KG',
      effDate: '01-01-2025',
      price: '4,285.688',
    },
    {
      id: 5,
      product: 'FFC MOP 50KG',
      title: 'FFC MOP 50KG',
      effDate: '01-01-2025',
      price: '4,285.688',
    },
    {
      id: 6,
      product: 'Sona Zinc (G) 3KG',
      title: 'Sona Zinc (G) 3KG',
      effDate: '01-01-2025',
      price: '4,285.688',
    },
  ]);
  const getF1Details = item => [
    {label: 'Products:', value: item.product},
    {label: 'Effective Date:', value: item.effDate},
    {label: 'Price Per Bag:', value: item.price},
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

export default useDtpViewModel;
