import React from 'react';
import NewOrdersView from '../../views/NewOrdersView';
import useNewOrdersViewModel from '../../viewmodels/useNewOrdersViewModel';

const NewOrders = () => {
    const { states, functions } = useNewOrdersViewModel();
    const { newOrdersData } = states;
    const { getDetails, toggleAccordion } = functions;
  
    return (
      <NewOrdersView
        newOrdersData={newOrdersData}
        getDetails={getDetails}
        toggleAccordion={toggleAccordion}
      />
    );
  };

export default NewOrders;
