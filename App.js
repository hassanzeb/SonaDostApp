/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useRef, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {BackHandler, Image, StatusBar, StyleSheet, View} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import Toast from 'react-native-toast-message';
import {
  Button,
  DMSansBold,
  DMSansRegular,
  ErrorModal,
  Loading,
} from './src/components';
import {handleBackPressGlobal} from './src/utils/backhandler';
import JailMonkey from 'jail-monkey';
import RNPreventScreenshot from 'react-native-screenshot-prevent';
import DeviceInfo from 'react-native-device-info';
import {icons} from './src/assets';
import {COLORS} from './src/theme/colors';
import {vh, vw} from './src/theme/dimenstion';

const App = () => {
  const [blocked, setBlocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigationRef = useRef(null);
  useEffect(() => {
    detectDevice();
    RNPreventScreenshot.enableSecureView();
    return () => {
      RNPreventScreenshot.disableSecureView();
    };
  }, []);

  const detectDevice = async () => {
    try {
      setLoading(true);
      const jailBroken = JailMonkey.isJailBroken();
      const isEmulator = await DeviceInfo.isEmulator();
      setLoading(false);
      if (jailBroken || isEmulator) {
        setBlocked(false);
      }
    } catch (e) {
      setLoading(false);
    }
  };
  const getActiveState = state => {
    if (!state) {
      return null;
    }
    const route = state.routes[state.index];
    if (route.state) {
      return getActiveState(route.state);
    }
    return state;
  };

  const getActiveRoute = state => {
    if (!state || !state.routes || state.routes.length === 0) return null;
    const route = state.routes[state.index ?? 0];
    if (route.state) {
      return getActiveRoute(route.state);
    }
    return route;
  };
  const setupBackHandler = () => {
    const onBackPress = () => {
      const rootState = navigationRef.current?.getRootState();
      const activeState = getActiveState(rootState);
      const stackRoutes = activeState?.routes;

      if (stackRoutes?.length > 0) {
        return handleBackPressGlobal(
          navigationRef.current,
          stackRoutes,
          getActiveRoute(rootState),
        );
      }
      return false;
    };

    const sub = BackHandler.addEventListener('hardwareBackPress', onBackPress);

    const unsubscribe = navigationRef.current?.addListener(
      'beforeRemove',
      e => {
        const rootState = navigationRef.current?.getRootState();
        const activeState = getActiveState(rootState);
        const stackRoutes = activeState?.routes;

        const handled = handleBackPressGlobal(
          navigationRef.current,
          stackRoutes,
        );
        if (handled) {
          e.preventDefault();
        }
      },
    );

    return () => {
      sub.remove();
      unsubscribe?.();
    };
  };

  useEffect(() => {
    if (navigationRef.current) {
      return setupBackHandler();
    }
  }, []);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        {loading ? (
          <Loading />
        ) : blocked ? (
          <View style={styles.rootedContainer}>
            <Image style={styles.rooted} source={icons.rootedIcon} />
            <DMSansBold
              style={styles.deviceRootedText}
              name={'We see your device is rooted'}
            />
            <DMSansRegular
              style={styles.rottedPoints}
              name="Rooting can expose your device to malware and allow unauthorized access of your data."
            />
            <DMSansRegular
              style={styles.rottedPoints}
              name="For your security, Sona Dost (2.0) app doesnot run on rooted devices."
            />
            <DMSansRegular
              style={styles.rottedPoints}
              name="To use Sona Dost (2.0) on this device please restore it to its non-rooted state."
            />
            <Button
              onPress={() => BackHandler.exitApp()}
              containerStyle={styles.button}
              buttonName={'Exit App'}
            />
          </View>
        ) : (
          <NavigationContainer
            ref={navigationRef}
            onReady={() => {
              setupBackHandler();
            }}>
            <StatusBar
              translucent
              backgroundColor="transparent"
              barStyle="light-content"
            />
            <MainStack />
            <Toast />
            <ErrorModal />
          </NavigationContainer>
        )}
      </PersistGate>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.appBackground,
  },
  rooted: {
    height: vh * 15,
    alignSelf: 'center',
    width: vw * 25,
    resizeMode: 'contain',
  },
  rootedContainer: {
    flex: 1,
    paddingHorizontal: vw * 3,
    justifyContent: 'center',
  },
  deviceRootedText: {
    textAlign: 'left',
    marginVertical: vh * 2,
    fontSize: vh * 4,
  },
  rottedPoints: {
    textAlign: 'left',
    fontSize: vh * 2,
    marginVertical: vh,
  },
  button: {
    width: '100%',
    height: vh * 7,
    borderRadius: vw * 3,
  },
});
