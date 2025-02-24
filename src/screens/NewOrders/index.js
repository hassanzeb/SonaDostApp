import React from 'react';
import NewOrdersView from '../../views/NewOrdersView';
import useNewOrdersViewModel from '../../viewmodels/useNewOrdersViewModel';

const NewOrders = () => {
  const {states, functions} = useNewOrdersViewModel();
  const {newOrdersData, loading} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <NewOrdersView
      newOrdersData={newOrdersData}
      loading={loading}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default NewOrders;
