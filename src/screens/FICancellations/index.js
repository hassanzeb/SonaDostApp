import React from 'react';
import useFICancellationsViewModel from '../../viewmodels/useFICancellationsViewModel';
import FICancellationsView from '../../views/FICancellationsView';

const FICancellations = () => {
  const {states, functions} = useFICancellationsViewModel();
  const {data, loading} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <FICancellationsView
      loading={loading}
      data={data}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default FICancellations;
