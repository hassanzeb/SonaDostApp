import React from 'react';
import RequestAuthorityView from '../../views/RequestAuthorityLetterView';
import useRequestAuthorityLetterView from '../../viewmodels/useRequestAuthorityLetterView';

const RequestAuthorityLetter = () => {
  const {states, functions} = useRequestAuthorityLetterView();
  const {setSeleectedOrder, onChange, createRequest} = functions;
  const {orderDetails, selectedOrder, loading, orders, details} = states;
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
    />
  );
};

export default RequestAuthorityLetter;
