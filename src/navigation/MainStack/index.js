import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import Splash from '../../screens/Splash';
import DeviceInfo from 'react-native-device-info';
import {useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {setDevieId} from '../../redux/authSlice';
const MainStack = () => {
  const Stack = createStackNavigator();
  const dispatch = useDispatch();

  const fetchAndStoreDevieInfo = async () => {
    try {
      const uniqueId = await DeviceInfo.getAndroidId();
      dispatch(setDevieId(uniqueId));
    } catch (error) {
      console.log('Error while generating device id', error);
    }
  };

  useEffect(() => {
    fetchAndStoreDevieInfo();
  }, []);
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
