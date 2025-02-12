import {createStackNavigator} from '@react-navigation/stack';
import Disclaimer from '../../screens/Disclaimer';
import Home from '../../screens/Home';
import PendingOrders from '../../screens/PendingOrders';
import Notifications from '../../screens/Notifications';
import MoreOption from '../../screens/MoreOptions';
import Dtp from '../../screens/Dtp';

const MainStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Disclaimer'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Disclaimer" component={Disclaimer} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="PendingOrders" component={PendingOrders} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="MoreOptions" component={MoreOption} />
      <Stack.Screen name="Dtp" component={Dtp} />
    </Stack.Navigator>
  );
};
export default MainStack;
