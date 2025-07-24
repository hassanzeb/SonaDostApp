import {createStackNavigator} from '@react-navigation/stack';
import Disclaimer from '../../screens/Disclaimer';
import Signup from '../../screens/Signup';
import ResetPassword from '../../screens/ResetPassword';
import OTPVerification from '../../screens/OTPVerification';
import Login from '../../screens/Login';
import ForgotPassword from '../../screens/ForgotPassword';
import {ErrorModal} from '../../components';
import Splash from '../../screens/Splash';
import {useSelector} from 'react-redux';

const AuthStack = () => {
  const {showSplash} = useSelector(state => state.auth);

  const Stack = createStackNavigator();
  return (
    <>
      <Stack.Navigator
        initialRouteName={showSplash ? 'Splash' : 'Login'}
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Disclaimer" component={Disclaimer} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="OtpVerification" component={OTPVerification} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
      </Stack.Navigator>
      <ErrorModal />
    </>
  );
};
export default AuthStack;
