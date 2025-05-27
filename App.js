import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import Toast from 'react-native-toast-message';
import {ErrorModal} from './src/components';
// import RNPreventScreenshot from 'react-native-screenshot-prevent';

const App = () => {
  // useEffect(() => {
  //   RNPreventScreenshot.enableSecureView();
  //   return () => {
  //     RNPreventScreenshot.disableSecureView();
  //   };
  // }, []);
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <NavigationContainer>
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
