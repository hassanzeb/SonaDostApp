import React from 'react';
import SalesCertificateView from '../../views/SalesCertificateView';
import useSalesCertificateViewModel from '../../viewmodels/useSalesCertificateViewModel';

const SalesCertificate = () => {
  const {states, functions} = useSalesCertificateViewModel();
  const {dates, loading, file, callSent} = states;
  const {onSelectDate, onPressDowload, onPressView, fetchCertificate} =
    functions;
  return (
    <SalesCertificateView
      loading={loading}
      dates={dates}
      callSent={callSent}
      onSelectDate={onSelectDate}
      onPressView={onPressView}
      file={file}
      onPressDowload={onPressDowload}
      fetchCertificate={fetchCertificate}
    />
  );
};
export default SalesCertificate;
