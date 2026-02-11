/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import AuthStack from '../AuthStack';
import DrawerStack from '../DrawerStack';
import DeviceInfo from 'react-native-device-info';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setDeviceName, setDevieId} from '../../redux/authSlice';
import {post} from '../../api';
import endpoints from '../../api/endpoints';
import {resetGeneralSlice} from '../../redux/generalSlice';
import SpInAppUpdates, {IAUUpdateKind} from 'sp-react-native-in-app-updates';
import {Linking, Platform} from 'react-native';
import {UpdateVersionModal} from '../../components';

const MainStack = () => {
  const {user, savedDate} = useSelector(state => state.auth);
  const Stack = createStackNavigator();
  const dispatch = useDispatch();
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const settleForUpdates = async () => {
    const inAppUpdates = new SpInAppUpdates(false);
    try {
      let result = await inAppUpdates.checkNeedsUpdate();
      if (result.shouldUpdate) {
        let updateOptions = {};
        if (Platform.OS === 'android') {
          updateOptions = {
            updateType: IAUUpdateKind.IMMEDIATE,
          };
          inAppUpdates.startUpdate(updateOptions);
        } else {
          setShowUpdateModal(true);
        }
      }
    } catch (e) {
      console.log('Error from app update', e);
    }
  };

  const openAppStore = async () => {
    setShowUpdateModal(false);
    const url = 'itms-apps://apps.apple.com/app/id6745168255';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        await Linking.openURL('https://apps.apple.com/app/id6745168255');
      }
    } catch (err) {
      console.error('Error opening App Store:', err);
    }
  };

  const fetchAndStoreDevieInfo = async () => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      const deviceName = await DeviceInfo.getDeviceName();
      dispatch(setDevieId(uniqueId));
      dispatch(setDeviceName(deviceName));
      // dispatch(setDevieId('cbb8b5e81aac9d5e'));
      // dispatch(setDevieId('042260e951b7ba0d'));

      // dispatch(setDevieId('6B07C47D-38B8-4A31-8873-3C8784DBDA12'));
    } catch (error) {
      console.log('Error while generating device id', error);
    }
  };

  useEffect(() => {
    settleForUpdates();
    dispatch(resetGeneralSlice());
    if (savedDate?.role === 'SALES') {
      post(endpoints.account.logout, {ID: savedDate?.id}).finally(() => {});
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

      <UpdateVersionModal
        onPressUpdate={() => {
          openAppStore();
        }}
        onPressClose={() => setShowUpdateModal(false)}
        visible={showUpdateModal}
      />
    </>
  );
};
export default MainStack;
