import React from 'react';
import AvailableQuotaView from '../../views/AvailableQuotaView';
import useAvailableQuotaViewModel from '../../viewmodels/useAvailableQuotaViewModel';

const AvailableQuota = () => {
  const {states} = useAvailableQuotaViewModel();
  const {data, series, seriesAvailable} = states;
  return (
    <AvailableQuotaView
      data={data}
      series={series}
      seriesAvailable={seriesAvailable}
    />
  );
};

export default AvailableQuota;
