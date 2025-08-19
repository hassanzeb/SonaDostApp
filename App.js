import React, {useEffect, useRef} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {BackHandler, StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import Toast from 'react-native-toast-message';
import {ErrorModal} from './src/components';
import {handleBackPressGlobal} from './src/utils/backhandler';
// import RNPreventScreenshot from 'react-native-screenshot-prevent';

const App = () => {
  const navigationRef = useRef(null);
  // useEffect(() => {
  //   RNPreventScreenshot.enableSecureView();
  //   return () => {
  //     RNPreventScreenshot.disableSecureView();
  //   };
  // }, []);

  const getActiveState = state => {
    if (!state) return null;
    const route = state.routes[state.index];
    if (route.state) {
      return getActiveState(route.state);
    }
    return state;
  };

  useEffect(() => {
    const onBackPress = () => {
      const rootState = navigationRef.current?.getRootState();
      const activeState = getActiveState(rootState);
      const stackRoutes = activeState?.routes;

      if (stackRoutes?.length > 0) {
        return handleBackPressGlobal(navigationRef.current, stackRoutes);
      }
      return false;
    };

    const sub = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => sub.remove();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <NavigationContainer ref={navigationRef}>
          <StatusBar
            translucent
            backgroundColor="transparent"
            barStyle="light-content"
          />
          <MainStack />
          <Toast />
          <ErrorModal />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
};

export default App;
