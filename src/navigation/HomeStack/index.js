import {createStackNavigator} from '@react-navigation/stack';
import HelpDesk from '../../screens/HelpDesk';
import PendingOrderInfo from '../../screens/PendingOrderInfo';
import ProductPriceListInfo from '../../screens/ProductPriceListInfo';
import SalesOrderReportInfo from '../../screens/SalesOrderReportnfo';
import InvoiceReportInfo from '../../screens/InvoiceReportInfo';
import FfcFertilizerInfo from '../../screens/FfcFertilizerInfo';
import DealerSalesPriceInfo from '../../screens/DealerSalesPriceInfo';
import AccountBalanceInfo from '../../screens/AccountBalanceInfo';
import DealerTransferPriceInfo from '../../screens/DealerTransferPriceInfo';
import Home from '../../screens/Home';
import PendingOrders from '../../screens/PendingOrders';
import PendingOrderDetails from '../../screens/PendingOrderDetails';
import Dtp from '../../screens/Dtp';
import Notifications from '../../screens/Notifications';
import MoreOption from '../../screens/MoreOptions';
import NavigationOptions from '../NavigationOptions';
import OrderReport from '../../screens/OrderReport';
import {useLayoutEffect} from 'react';
import {useNavigationState} from '@react-navigation/native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import SalesProifle from '../../screens/SalesProfile';
import ContactOfficers from '../../screens/ContactOfficers';
import NewOrders from '../../screens/NewOrders';
import InvoiceNotification from '../../screens/InvoiceNotification';
import CancelledOrder from '../../screens/CancelledOrders';
import InvoiceCancellation from '../../screens/InvoiceCancellation';
import FiNotification from '../../screens/FiNotification';
import FICancellations from '../../screens/FICancellations';
import OtherNotifications from '../../screens/OtherNotifications';
import AccountBalance from '../../screens/AccountBalance';
import InvoiceReport from '../../screens/InvoiceReport';
import Ffc from '../../screens/Ffc';
import TopUpRequest from '../../screens/TopUpRequest';
import SalesOrderRequest from '../../screens/SalesOrderRequest';
import RequestOrder from '../../screens/RequestOrder';
import OftRegistration from '../../screens/OftRegistration';
import OFTRegMCB from '../../screens/OFTRegMCB';
import OrderSummary from '../../screens/OrderSummary';
import OFTRegHBL from '../../screens/OFTRegHBL';

const HomeStack = ({}) => {
  const Stack = createStackNavigator();

  // const state = useNavigationState(state => state);
  // const homeStack = state.routes.find(route => route.name === 'HomeStack');
  // const currentHomeStackRoute =
  //   homeStack?.state?.routeNames[homeStack.state.index];

  // useLayoutEffect(() => {
  //   if (currentHomeStackRoute) {
  //     const defaultTabBarStyle = {
  //       backgroundColor: COLORS.white,
  //       height: vh * 10,
  //       borderWidth: 0,
  //       borderTopLeftRadius: vw * 6,
  //       borderTopRightRadius: vw * 6,
  //     };
  //     if (currentHomeStackRoute !== 'Home') {
  //       navigation.setOptions({
  //         tabBarStyle: {
  //           ...defaultTabBarStyle,
  //           display: 'none',
  //         },
  //       });
  //     }
  //     return () => {
  //       navigation.setOptions({
  //         tabBarStyle: {
  //           ...defaultTabBarStyle,
  //           display: 'flex',
  //         },
  //       });
  //     };
  //   }
  // }, [currentHomeStackRoute]);

  return (
    <Stack.Navigator
      initialRouteName={'Home'}
      screenOptions={NavigationOptions}>
      <Stack.Screen
        options={{headerShown: false}}
        name="Home"
        component={Home}
      />
      <Stack.Screen name="PendingOrders" component={PendingOrders} />
      <Stack.Screen name="Dtp" component={Dtp} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="MoreOptions" component={MoreOption} />
      <Stack.Screen name="OrderReport" component={OrderReport} />
      <Stack.Screen name="SalesProifle" component={SalesProifle} />
      <Stack.Screen
        name="PendingOrderDetails"
        component={PendingOrderDetails}
      />
      <Stack.Screen name="NewOrders" component={NewOrders} />
      <Stack.Screen
        name="InvoiceNotification"
        component={InvoiceNotification}
      />
      <Stack.Screen name="CancelledOrder" component={CancelledOrder} />
      <Stack.Screen
        name="InvoiceCancellation"
        component={InvoiceCancellation}
      />
      <Stack.Screen name="FiNotification" component={FiNotification} />
      <Stack.Screen name="FICancellations" component={FICancellations} />
      <Stack.Screen name="OtherNotifications" component={OtherNotifications} />
      <Stack.Screen name="AccountBalance" component={AccountBalance} />
      <Stack.Screen name="InvoiceReport" component={InvoiceReport} />
      <Stack.Screen name="FFCTax" component={Ffc} />
      <Stack.Screen name="TopUpRequest" component={TopUpRequest} />
      <Stack.Screen name="SalesOrderRequest" component={SalesOrderRequest} />
      <Stack.Screen name="CreateSaleOrder" component={RequestOrder} />
      <Stack.Screen name="OftRegistration" component={OftRegistration} />
      <Stack.Screen name="OftRegMCB" component={OFTRegMCB} />
      <Stack.Screen name="OrderSummary" component={OrderSummary} />
      <Stack.Screen name="OFTRegHBL" component={OFTRegHBL} />
      <Stack.Screen name="OFTRegMCB" component={OFTRegMCB} />


    </Stack.Navigator>
  );
};
export default HomeStack;
