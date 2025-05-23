import React from 'react';
import NewOrdersView from '../../views/NewOrdersView';
import useNewOrdersViewModel from '../../viewmodels/useNewOrdersViewModel';

const NewOrders = () => {
  const {states, functions} = useNewOrdersViewModel();
  const {newOrdersData, loading, scrollViewRef} = states;
  const {getDetails, toggleAccordion, scrollToTop} = functions;

  return (
    <NewOrdersView
      newOrdersData={newOrdersData}
      loading={loading}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
      scrollToTop={scrollToTop}
      scrollViewRef={scrollViewRef}
    />
  );
};

export default NewOrders;
