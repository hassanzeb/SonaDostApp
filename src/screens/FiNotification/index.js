import React from 'react';
import useFiNotificationViewModel from '../../viewmodels/useFiNotificationViewModel';
import FiNotificationView from '../../views/FiNotificationView';

const FiNotification = () => {
  const {states, functions} = useFiNotificationViewModel();
  const {data} = states;
  const {getF1Details, toggleAccordion} = functions;

  return (
    <FiNotificationView
      data={data}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default FiNotification;
