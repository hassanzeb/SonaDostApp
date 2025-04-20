import React from 'react';
import FICancellationsView from '../../views/NewOrdersView';
import useFICancellationsViewModel from '../../viewmodels/useFICancellationsViewModel';

const FICancellations = () => {
  const {states, functions} = useFICancellationsViewModel();
  const {data} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <FICancellationsView
      data={data}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default FICancellations;
