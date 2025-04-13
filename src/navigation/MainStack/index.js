import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import DeviceInfo from 'react-native-device-info';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setDevieId} from '../../redux/authSlice';
import {ErrorModal} from '../../components';
import RNBootSplash from 'react-native-bootsplash';
const MainStack = () => {
  const {user} = useSelector(state => state.auth);
  const Stack = createStackNavigator();
  const dispatch = useDispatch();

  const fetchAndStoreDevieInfo = async () => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      dispatch(setDevieId(uniqueId));
    } catch (error) {
      console.log('Error while generating device id', error);
    }
  };

  useEffect(() => {
    RNBootSplash.hide({fade: true});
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

      <ErrorModal />
    </>
  );
};
export default MainStack;
