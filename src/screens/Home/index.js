import React from 'react';
import HomeView from '../../views/HomeView';
import useHomeViewModel from '../../viewmodels/useHomeViewModel';

const Home = () => {
  const {states} = useHomeViewModel();

  const {menus} = states;
  return <HomeView menus={menus} />;
};

export default Home;
