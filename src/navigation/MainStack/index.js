import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import DeviceInfo from 'react-native-device-info';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setDeviceName, setDevieId} from '../../redux/authSlice';
import RNBootSplash from 'react-native-bootsplash';
const MainStack = () => {
  const {user} = useSelector(state => state.auth);
  const Stack = createStackNavigator();
  const dispatch = useDispatch();

  const fetchAndStoreDevieInfo = async () => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      const deviceName = await DeviceInfo.getDeviceName();
      const id2 = await DeviceInfo.getAndroidId();
      console.log(uniqueId, id2);

      // dispatch(setDevieId('042260e951b7ba0d'));
      dispatch(setDevieId(id2));
      dispatch(setDeviceName(deviceName));
    } catch (error) {
      console.log('Error while generating device id', error);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      RNBootSplash.hide({fade: true});
    }, 3000);

    fetchAndStoreDevieInfo();
  }, []);

  return (
    <>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {!user ? (
          <Stack.Screen name={'AuthStack'} component={AuthStack} />
        ) : (
          <Stack.Screen name={'DrawerStack'} component={DrawerStack} />
        )}
      </Stack.Navigator>
    </>
  );
};
export default MainStack;
