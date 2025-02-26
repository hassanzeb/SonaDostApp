import React from 'react';
import useTopUpRequestViewModel from '../../viewmodels/useTopUpRequestViewModel';
import TopUpRequestView from '../../views/TopUpRequestView';

const TopUpRequest = () => {
  const {states, functions} = useTopUpRequestViewModel();
  const {data, invoiceNumber, topupreqModal, topupsuccessModal} = states;
  const {handleTopUpRequest, handleCloseModal} = functions;

  return (
    <TopUpRequestView
      data={data}
      invoiceNumber={invoiceNumber}
      showTopUpReqModal={topupreqModal}
      showTopUpSuccessModal={topupsuccessModal}
      handleCloseModal={handleCloseModal}
      handleTopUpRequest={handleTopUpRequest}
    />
  );
};

export default TopUpRequest;
