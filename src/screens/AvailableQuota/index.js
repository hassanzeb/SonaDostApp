import React from 'react';
import AvailableQuotaView from '../../views/AvailableQuotaView';
import useAvailableQuotaViewModel from '../../viewmodels/useAvailableQuotaViewModel';

const AvailableQuota = ({route}) => {
  const {states} = useAvailableQuotaViewModel({route});
  const {data, pieData, product} = states;
  return <AvailableQuotaView product={product} data={data} pieData={pieData} />;
};

export default AvailableQuota;
