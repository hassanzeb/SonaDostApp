import React from 'react';
import SalesCertificateView from '../../views/SalesCertificateView';
import useSalesCertificateViewModel from '../../viewmodels/useSalesCertificateViewModel';

const SalesCertificate = () => {
  const {states, functions} = useSalesCertificateViewModel();
  const {dates} = states;
  const {onSelectDate} = functions;
  return <SalesCertificateView dates={dates} onSelectDate={onSelectDate} />;
};
export default SalesCertificate;
