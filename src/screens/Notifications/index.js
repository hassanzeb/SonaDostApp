import React from 'react'
import NotificationsView from '../../views/NotificationsView'
import useNotificationsViewModel from '../../viewmodels/useNotificationsViewModel'

const Notifications = () => {
  const { states } = useNotificationsViewModel();
  const { data } = states;
  return (
    <NotificationsView
    data={data}
    />
  )
}

export default Notifications