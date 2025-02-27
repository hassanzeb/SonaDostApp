import React from 'react';
import HomeView from '../../views/HomeView';
import useHomeViewModel from '../../viewmodels/useHomeViewModel';

const Home = ({navigation}) => {
  const {states, functions} = useHomeViewModel({navigation});
  const {menus} = states;
  const {onPressMenu, onPressDrawerIcon, onPressNotification} = functions;
  return (
    <HomeView
      onPressDrawerIcon={onPressDrawerIcon}
      onPressMenu={onPressMenu}
      menus={menus}
      onPressNotification={onPressNotification}
    />
  );
};

export default Home;
