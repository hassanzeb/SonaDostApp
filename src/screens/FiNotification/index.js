import React from 'react';
import useFiNotificationViewModel from '../../viewmodels/useFiNotificationViewModel';
import FiNotificationView from '../../views/FiNotificationView';

const FiNotification = () => {
  const {states, functions} = useFiNotificationViewModel();
  const {data, scrollViewRef, loading} = states;
  const {getF1Details, toggleAccordion, scrollToTop} = functions;

  return (
    <FiNotificationView
      data={data}
      getF1Details={getF1Details}
      loading={loading}
      toggleAccordion={toggleAccordion}
      scrollToTop={scrollToTop}
      scrollViewRef={scrollViewRef}
    />
  );
};

export default FiNotification;
