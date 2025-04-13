import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import MyProfile from '../../screens/MyProfile';
import NavigationOptions from '../NavigationOptions';

const ProfileStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Profile'}
      screenOptions={NavigationOptions}>
      <Stack.Screen name="Profile" component={MyProfile} />
    </Stack.Navigator>
  );
};
export default ProfileStack;
