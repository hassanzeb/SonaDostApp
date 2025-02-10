import {useState} from 'react';
import {images} from '../assets';

const useRequestOrderModel = () => {
  const [expandedOrder, setExpandedOrder] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState({
    orderType: '---',
    product: '---',
    quantity: '---',
    price: '---',
    location: '---',
    deliveryType: '---',
  });

  const products = [
    {id: 1, productName: 'Sona Urea', price: 100, image: images.sonaUrea},
    {id: 2, productName: 'Sona DAP & FFC DAP', price: 80, image: images.ffcDap},
    {id: 3, productName: 'FFC SOP', price: 120, image: images.ffcSop},
    {id: 4, productName: 'FFC MOP', price: 100, image: images.ffcMop},
    {id: 5, productName: 'Sona Boron', price: 150, image: images.sonaBoron},
    {id: 6, productName: 'Sona Zinc', price: 120, image: images.sonaZinc},
  ];

  const toggleAccordion = expand => {
    setExpandedOrder(expand);
  };

  const handleOrderDetail = item => {
    setOrderDetails({...orderDetails, [item?.property]: item?.value});
    setCurrentStep(item?.step);
  };

  return {
    states: {
      orderDetails,
      expandedOrder,
      currentStep,
      products,
    },
    functions: {
      toggleAccordion,
      handleOrderDetail,
    },
  };
};

export default useRequestOrderModel;
