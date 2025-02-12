import React from 'react';
import NotificationsView from '../../views/NotificationsView';
import useNotificationsViewModel from '../../viewmodels/useNotificationsViewModel';

const Notifications = ({navigation}) => {
  const {states, functions} = useNotificationsViewModel({navigation});
  const {data} = states;
  const {onPressMenu} = functions;
  return <NotificationsView onPressMenu={onPressMenu} data={data} />;
};

export default Notifications;
