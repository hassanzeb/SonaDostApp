import React from 'react';
import useRequestForApprovalViewModel from '../../viewmodels/useRequestForApprovalViewModel';
import RequestForApprovalView from '../../views/RequestForApprovalView';

const RequestForApproval = ({route, navigation}) => {
  const {states, functions} = useRequestForApprovalViewModel({
    route,
    navigation,
  });
  const {
    data,
    isOrderExpanded,
    getDealerDetails,
    getOrderDetails,
    loading,
    remarksLoading,
    approveRejectLoading,
    showModal,
    message,
  } = states;
  const {
    toggleAccordion,
    onChangeText,
    onPressSave,
    onPressApproveReject,
    onCloseModal,
    handleNavigate,
  } = functions;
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
      onCloseModal={onCloseModal}
      showModal={showModal}
      message={message}
      handleNavigate={handleNavigate}
    />
  );
};

export default RequestForApproval;
