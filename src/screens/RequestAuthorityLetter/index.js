import React from 'react';
import RequestAuthorityView from '../../views/RequestAuthorityLetterView';
import useRequestAuthorityLetterView from '../../viewmodels/useRequestAuthorityLetterView';

const RequestAuthorityLetter = () => {
  const {states, functions} = useRequestAuthorityLetterView();
  const {
    setSeleectedOrder,
    onChange,
    createRequest,
    copyToClipboard,
    onCloseModal,
    onPressSubmit,
    onPressNo,
  } = functions;
  const {
    orderDetails,
    selectedOrder,
    loading,
    orders,
    details,
    showSuccessModal,
    authorityId,
    showConfirmationModal,
  } = states;
  return (
    <RequestAuthorityView
      selectedOrder={selectedOrder}
      orderDetails={orderDetails}
      loading={loading}
      orders={orders}
      details={details}
      setSeleectedOrder={setSeleectedOrder}
      createRequest={createRequest}
      onChange={onChange}
      showSuccessModal={showSuccessModal}
      authorityId={authorityId}
      copyToClipboard={copyToClipboard}
      onCloseModal={onCloseModal}
      onPressSubmit={onPressSubmit}
      onPressNo={onPressNo}
      showConfirmationModal={showConfirmationModal}
    />
  );
};

export default RequestAuthorityLetter;
