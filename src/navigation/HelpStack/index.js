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
import NavigationOptions from '../NavigationOptions';

const HelpStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'HelpDesk'}
      screenOptions={NavigationOptions}>
      <Stack.Screen name="HelpDesk" component={HelpDesk} />
      <Stack.Screen name="PendingOrderInfo" component={PendingOrderInfo} />
      <Stack.Screen
        name="DealerTransferPriceInfo"
        component={DealerTransferPriceInfo}
      />

      <Stack.Screen name="AccountBalanceInfo" component={AccountBalanceInfo} />
      <Stack.Screen
        name="ProductPriceListInfo"
        component={ProductPriceListInfo}
      />
      <Stack.Screen
        name="SalesOrderReportInfo"
        component={SalesOrderReportInfo}
      />
      <Stack.Screen name="InvoiceReportInfo" component={InvoiceReportInfo} />
      <Stack.Screen name="FfcFertilizerInfo" component={FfcFertilizerInfo} />
      <Stack.Screen
        name="DealerSalesPriceInfo"
        component={DealerSalesPriceInfo}
      />
    </Stack.Navigator>
  );
};
export default HelpStack;
