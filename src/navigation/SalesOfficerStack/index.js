import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import NavigationOptions from '../NavigationOptions';
import SalesOfficerDashboard from '../../screens/SalesOfficerDashboard';
import QuotaSummary from '../../screens/QuotaSummary';
import OrderRequests from '../../screens/OrderRequests';
import RequestForApproval from '../../screens/RequestForApproval';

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
      <Stack.Screen name="OrderRequests" component={OrderRequests} />
      <Stack.Screen name="RequestForApproval" component={RequestForApproval} />
    </Stack.Navigator>
  );
};
export default SalesOfficerStack;
