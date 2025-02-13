import {createStackNavigator} from '@react-navigation/stack';
import Welcome from '../../screens/Welcome';
import Disclaimer from '../../screens/Disclaimer';

const AuthStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Welcome'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="Disclaimer" component={Disclaimer} />
    </Stack.Navigator>
  );
};
export default AuthStack;
