import {createStackNavigator} from '@react-navigation/stack';
import Welcome from '../../screens/Welcome';
import Disclaimer from '../../screens/Disclaimer';
import Signup from '../../screens/Signup';
import ResetPassword from '../../screens/ResetPassword';
import ForgetPassword from '../../screens/ForgetPassword';
import OTPVerification from '../../screens/OTPVerification';

const AuthStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'Welcome'}
      screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="Welcome" component={Welcome} /> */}
      {/* <Stack.Screen name="Disclaimer" component={Disclaimer} /> */}
      {/* <Stack.Screen name="Signup" component={Signup} /> */}
      {/* <Stack.Screen name="ForgotPassword" component={ForgetPassword} /> */}
      {/* <Stack.Screen name="OtpVerification" component={OTPVerification} /> */}
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
    </Stack.Navigator>
  );
};
export default AuthStack;
