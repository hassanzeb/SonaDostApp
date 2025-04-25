import React from 'react';
import HomeView from '../../views/HomeView';
import useHomeViewModel from '../../viewmodels/useHomeViewModel';

const Home = ({navigation}) => {
  const {states, functions} = useHomeViewModel({navigation});
  const {menus, loading, notificationCount, ccdMenu, allowNavigation} = states;
  const {onPressMenu, onPressIconButton, onPressCardMenu} = functions;
  return (
    <HomeView
      onPressMenu={onPressMenu}
      menus={menus}
      loading={loading}
      allowNavigation={allowNavigation}
      notificationCount={notificationCount}
      onPressCardMenu={onPressCardMenu}
      ccdMenu={ccdMenu}
      onPressIconButton={onPressIconButton}
    />
  );
};

export default Home;
