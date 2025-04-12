import React from 'react';
import useRequestForApprovalViewModel from '../../viewmodels/useRequestForApprovalViewModel';
import RequestForApprovalView from '../../views/RequestForApprovalView';

const RequestForApproval = ({route}) => {
  const {states, functions} = useRequestForApprovalViewModel({route});
  const {data, isOrderExpanded, getDealerDetails, getOrderDetails} = states;
  const {toggleAccordion} = functions;

  return (
    <RequestForApprovalView
      data={data}
      isOrderExpanded={isOrderExpanded}
      getDealerDetails={getDealerDetails}
      getOrderDetails={getOrderDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default RequestForApproval;
