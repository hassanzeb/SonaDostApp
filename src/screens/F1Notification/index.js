import React from 'react'
import F1NotificationView from '../../views/F1NotificationView'
import useF1NotificationViewModel from '../../viewmodels/useF1NotificationViewModel'

const F1Notification = () => {
    const { states, functions } = useF1NotificationViewModel();
    const { data } = states;
    const { getF1Details } = functions;
  
    return (
      <F1NotificationView
      data={data}
      getF1Details={getF1Details}
      />
    );
}

export default F1Notification