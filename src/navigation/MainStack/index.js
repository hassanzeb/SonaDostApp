import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import Splash from '../../screens/Splash';

const MainStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Splash'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name="DrawerStack" component={DrawerStack} />
    </Stack.Navigator>
  );
};
export default MainStack;
