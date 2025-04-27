import React from 'react';
import AvailableQuotaView from '../../views/AvailableQuotaView';
import useAvailableQuotaViewModel from '../../viewmodels/useAvailableQuotaViewModel';

const AvailableQuota = ({route}) => {
  const {states} = useAvailableQuotaViewModel({route});
  const {data, series, seriesAvailable, loading} = states;

  return (
    <AvailableQuotaView
      loading={loading}
      data={data}
      series={series}
      seriesAvailable={seriesAvailable}
    />
  );
};

export default AvailableQuota;
