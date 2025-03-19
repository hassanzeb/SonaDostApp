import React from 'react';
import useTopUpRequestViewModel from '../../viewmodels/useTopUpRequestViewModel';
import TopUpRequestView from '../../views/TopUpRequestView';

const TopUpRequest = () => {
  const {states, functions} = useTopUpRequestViewModel();
  const {
    data,
    topupreqModal,
    topupsuccessModal,
    apiData,
    loading,
    topupLoading,
    billId,
  } = states;
  const {handleTopUpRequest, handleCloseModal, setterForApiData} = functions;

  return (
    <TopUpRequestView
      data={data}
      showTopUpReqModal={topupreqModal}
      showTopUpSuccessModal={topupsuccessModal}
      handleCloseModal={handleCloseModal}
      handleTopUpRequest={handleTopUpRequest}
      setterForApiData={setterForApiData}
      apiData={apiData}
      loading={loading}
      billId={billId}
      topupLoading={topupLoading}
    />
  );
};

export default TopUpRequest;
