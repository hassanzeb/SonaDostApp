import React from 'react';
import HelpDesk from './src/screens/HelpDesk';
import NewOrders from './src/screens/NewOrders';
import Notifications from './src/screens/Notifications';
import PendingOrderDetails from './src/screens/PendingOrderDetails';
import PendingOrders from './src/screens/PendingOrders';
import InvoiceNotification from './src/screens/InvoiceNotification';
import F1Notification from './src/screens/FiNotification';
import SalesProifle from './src/screens/SalesProfile';
import AccountBalance from './src/screens/AccountBalance';
import OrderLast30Days from './src/screens/OrderLast30Days';
import InvoiceReport from './src/screens/InvoiceReport';
import OrderLast60Days from './src/screens/OrderLast60Days';
import OrderReport from './src/screens/OrderReport';
import MyProfile from './src/screens/MyProfile';
import AuthStack from './src/navigation/AuthStack';
import {NavigationContainer} from '@react-navigation/native';
import Disclaimer from './src/screens/Disclaimer';
import MainStack from './src/navigation/MainStack';
import Tabs from './src/navigation/TabNavigator';
import {StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import Dashboard from './src/screens/Dashboard';

const App = () => {
  return (
    <Dashboard/>
    // <SafeAreaView style={styles.container}>
    //   <StatusBar
    //     barStyle="light-content"
    //     translucent={true}
    //     backgroundColor="transparent"
    //   />
    //   <NavigationContainer>
    //     <Tabs />
    //   </NavigationContainer>
    // </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
