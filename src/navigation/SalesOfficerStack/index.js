import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import NavigationOptions from '../NavigationOptions';
import SalesOfficerDashboard from '../../screens/SalesOfficerDashboard';
import NewRequestSummary from '../../screens/NewRequestSummary';
import QuotaSummary from '../../screens/QuotaSummary';

const SalesOfficerStack = () => {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator
      initialRouteName={'SalesOfficerDashboard'}
      screenOptions={NavigationOptions}>
      <Stack.Screen
        options={{headerShown: false}}
        name="SalesOfficerDashboard"
        component={SalesOfficerDashboard}
      />
      <Stack.Screen name="QuotaSummary" component={QuotaSummary} />
      <Stack.Screen name="NewRequestSummary" component={NewRequestSummary} />
    </Stack.Navigator>
  );
};
export default SalesOfficerStack;
