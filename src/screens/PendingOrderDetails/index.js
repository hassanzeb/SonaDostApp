import React from 'react';
import PendingOrderDetailsView from '../../views/PendingOrderDetailsView';
import usePendingOrderDetailsViewModel from '../../viewmodels/usePendingOrderDetailsViewModel';

const PendingOrderDetails = ({route}) => {
  const {states, functions} = usePendingOrderDetailsViewModel({route});
  const {data, loading} = states;
  const {pendingDetails, toggleAccordion} = functions;

  return (
    <PendingOrderDetailsView
      data={data}
      loading={loading}
      pendingDetails={pendingDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default PendingOrderDetails;
