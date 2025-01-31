import React from 'react'
import NewOrdersView from '../../views/NewOrdersView'
import useNewOrdersViewModel from '../../viewmodels/useNewOrdersViewModel'

const NewOrders = () => {
    const { states, functions } = useNewOrdersViewModel();
    const { newOrdersData, expandedOrders } = states;
    const { toggleAccordion } = functions;
  
    return (
      <NewOrdersView
        newOrdersData={newOrdersData}
        expandedOrders={expandedOrders}
        toggleAccordion={toggleAccordion}
      />
    );
  };

export default NewOrders