import {createStackNavigator} from '@react-navigation/stack';
import Disclaimer from '../../screens/Disclaimer';
import Home from '../../screens/Home';
import PendingOrders from '../../screens/PendingOrders';

const MainStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Disclaimer'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Disclaimer" component={Disclaimer} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="PendingOrders" component={PendingOrders} />
    </Stack.Navigator>
  );
};
export default MainStack;
