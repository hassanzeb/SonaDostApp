import React from 'react';
import useTopUpRequestViewModel from '../../viewmodels/useTopUpRequestViewModel';
import TopUpRequestView from '../../views/TopUpRequestView';

const TopUpRequest = () => {
  const {states, functions} = useTopUpRequestViewModel();
  const {
    data,
    invoiceNumber,
    topupreqModal,
    topupsuccessModal,
    apiData,
    loading,
  } = states;
  const {handleTopUpRequest, handleCloseModal, setterForApiData} = functions;

  return (
    <TopUpRequestView
      data={data}
      invoiceNumber={invoiceNumber}
      showTopUpReqModal={topupreqModal}
      showTopUpSuccessModal={topupsuccessModal}
      handleCloseModal={handleCloseModal}
      handleTopUpRequest={handleTopUpRequest}
      setterForApiData={setterForApiData}
      apiData={apiData}
      loading={loading}
    />
  );
};

export default TopUpRequest;
