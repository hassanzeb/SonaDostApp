import {useState} from 'react';
import {images} from '../assets';

const useRequestOrderModel = () => {
  const [expandedOrder, setExpandedOrder] = useState([]);
  const [currentStep, setCurrentStep] = useState(1.1);

  const allSteps = [1.1, 2.2, 2.2, 3.1, 3.2, 4.1];

  const [orderDetails, setOrderDetails] = useState({
    orderType: '---',
    product: '---',
    quantity: '--',
    price: '---',
    location: '---',
    transport: '---',
  });

  const products = [
    {id: 1, productName: 'Sona Urea', price: 13000, image: images.sonaUrea},
    {
      id: 2,
      productName: 'Sona DAP & FFC DAP',
      price: 8000,
      image: images.ffcDap,
    },
    {id: 3, productName: 'FFC SOP', price: 14500, image: images.ffcSop},
    {id: 4, productName: 'FFC MOP', price: 12300, image: images.ffcMop},
    {id: 5, productName: 'Sona Boron', price: 15020, image: images.sonaBoron},
    {id: 6, productName: 'Sona Zinc', price: 12058, image: images.sonaZinc},
  ];

  const toggleAccordion = expand => {
    setExpandedOrder(expand);
  };

  const handleOrderDetail = item => {
    setCurrentStep(item?.step);
    if (orderDetails[item.step]) {
      let bac = allSteps?.filter(step => item?.step < step);
      let temp = {...orderDetails};
      delete temp[item.step];
      bac.forEach(step => {
        delete temp[step];
      });

      setOrderDetails(temp);
      return;
    }
    setOrderDetails({
      ...orderDetails,
      [item?.id]: {[item?.property]: item?.value},
    });
  };

  const handleCancelOrder = () => {};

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
      handleCancelOrder,
    },
  };
};

export default useRequestOrderModel;
