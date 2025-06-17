import React from 'react';
import SalesCertificateView from '../../views/SalesCertificateView';
import useSalesCertificateViewModel from '../../viewmodels/useSalesCertificateViewModel';

const SalesCertificate = () => {
  const {states, functions} = useSalesCertificateViewModel();
  const {dates, loading, file} = states;
  const {onSelectDate, onPressDowload, onPressView} = functions;
  return (
    <SalesCertificateView
      loading={loading}
      dates={dates}
      onSelectDate={onSelectDate}
      onPressView={onPressView}
      file={file}
      onPressDowload={onPressDowload}
    />
  );
};
export default SalesCertificate;
