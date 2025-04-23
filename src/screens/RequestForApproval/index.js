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
    confirmationModal,
  } = states;
  const {
    toggleAccordion,
    onChangeText,
    onCloseModal,
    handleNavigate,
    handleConfirmation,
    onPressYes,
    onPressEdit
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
      remarksLoading={remarksLoading}
      approveRejectLoading={approveRejectLoading}
      onCloseModal={onCloseModal}
      showModal={showModal}
      message={message}
      handleNavigate={handleNavigate}
      onPressYes={onPressYes}
      handleConfirmation={handleConfirmation}
      confirmationModal={confirmationModal}
      onPressEdit={onPressEdit}
    />
  );
};

export default RequestForApproval;
