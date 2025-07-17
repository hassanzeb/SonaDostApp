import React from 'react';
import useOtherNotificationsViewModel from '../../viewmodels/useOtherNotificationsViewModel';
import OtherNotificationsView from '../../views/OtherNotificationsView';

const OtherNotifications = () => {
  const {states, functions} = useOtherNotificationsViewModel();
  const {data, loading} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <OtherNotificationsView
      data={data}
      loading={loading}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default OtherNotifications;
