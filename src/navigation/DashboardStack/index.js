import {createStackNavigator} from '@react-navigation/stack';
import NavigationOptions from '../NavigationOptions';
import Dashboard from '../../screens/Dashboard';
import OrderLast60Days from '../../screens/OrderLast60Days';
import OrderLast30Days from '../../screens/OrderLast30Days';
import SalesCurrentMonth from '../../screens/SalesCurrentMonth';
import PendingOrders from '../../screens/PendingOrders';
import AccountBalance from '../../screens/AccountBalance';
import PendingOrderDetails from '../../screens/PendingOrderDetails';
import CashCreditRatio from '../../screens/CashCreditRatio';
import SalesProifle from '../../screens/SalesProfile';
import SalesPreviousYear from '../../screens/SalesPreviousYear';

const DashboardStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Dashboard'}
      screenOptions={NavigationOptions}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="OrderLast60Days" component={OrderLast60Days} />
      <Stack.Screen name="AccountBalance" component={AccountBalance} />
      <Stack.Screen name="OrderLast30Days" component={OrderLast30Days} />
      <Stack.Screen name="SalesCurrentMonth" component={SalesCurrentMonth} />
      <Stack.Screen name="PendingOrders" component={PendingOrders} />
      <Stack.Screen name="SalesProifle" component={SalesProifle} />
      <Stack.Screen
        name="PendingOrderDetails"
        component={PendingOrderDetails}
      />
      <Stack.Screen name="CashCreditRatios" component={CashCreditRatio} />
      <Stack.Screen name="SalesPreviousYear" component={SalesPreviousYear} />
    </Stack.Navigator>
  );
};
export default DashboardStack;
