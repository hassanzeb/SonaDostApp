/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import DeviceInfo from 'react-native-device-info';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setDeviceName, setDevieId} from '../../redux/authSlice';
import RNBootSplash from 'react-native-bootsplash';
import {post} from '../../api';
import endpoints from '../../api/endpoints';
import {resetGeneralSlice} from '../../redux/generalSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MainStack = () => {
  const {user, savedDate} = useSelector(state => state.auth);
  const Stack = createStackNavigator();
  const dispatch = useDispatch();

  const fetchAndStoreDevieInfo = async () => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      const deviceName = await DeviceInfo.getDeviceName();
      // dispatch(setDevieId(uniqueId));
      dispatch(setDeviceName(deviceName));
      // dispatch(setDevieId('042260e951b7ba0d'));
      dispatch(setDevieId('cbb8b5e81aac9d5e'));
    } catch (error) {
      console.log('Error while generating device id', error);
    }
  };

  useEffect(() => {
    dispatch(resetGeneralSlice());
    if (savedDate?.role === 'SALES') {
      post(endpoints.account.logout, {ID: savedDate?.id}).finally(() => {
        setTimeout(() => {
          RNBootSplash.hide({fade: true});
        }, 3000);
      });
    } else {
      setTimeout(() => {
        RNBootSplash.hide({fade: true});
      }, 3000);
    }

    fetchAndStoreDevieInfo();
  }, [savedDate]);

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
