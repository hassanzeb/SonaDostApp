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
    balances,
  } = states;
  const {
    handleTopUpRequest,
    handleCloseModal,
    setterForApiData,
    copyToClipboard,
  } = functions;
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
      copyToClipboard={copyToClipboard}
      balances={balances}
    />
  );
};

export default TopUpRequest;
