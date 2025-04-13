import React from 'react';
import useRequestForApprovalViewModel from '../../viewmodels/useRequestForApprovalViewModel';
import RequestForApprovalView from '../../views/RequestForApprovalView';

const RequestForApproval = ({route}) => {
  const {states, functions} = useRequestForApprovalViewModel({route});
  const {
    data,
    isOrderExpanded,
    getDealerDetails,
    getOrderDetails,
    loading,
    remarksLoading,
    approveRejectLoading,
  } = states;
  const {toggleAccordion, onChangeText, onPressSave, onPressApproveReject} =
    functions;
  return (
    <RequestForApprovalView
      data={data}
      isOrderExpanded={isOrderExpanded}
      loading={loading}
      getDealerDetails={getDealerDetails}
      getOrderDetails={getOrderDetails}
      toggleAccordion={toggleAccordion}
      onChangeText={onChangeText}
      onPressSave={onPressSave}
      remarksLoading={remarksLoading}
      approveRejectLoading={approveRejectLoading}
      onPressApproveReject={onPressApproveReject}
    />
  );
};

export default RequestForApproval;
