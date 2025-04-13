import React from 'react';
import useOtherNotificationsViewModel from '../../viewmodels/useOtherNotificationsViewModel';
import OtherNotificationsView from '../../views/OtherNotificationsView';

const OtherNotifications = () => {
  const {states, functions} = useOtherNotificationsViewModel();
  const {data} = states;
  const {getDetails, toggleAccordion} = functions;

  return (
    <OtherNotificationsView
      data={data}
      getDetails={getDetails}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default OtherNotifications;
