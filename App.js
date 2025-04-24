import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import Toast from 'react-native-toast-message';
import {ErrorModal} from './src/components';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <SafeAreaView style={styles.container}>
          <NavigationContainer>
            <StatusBar
              barStyle={'lightF-content'}
              translucent
              backgroundColor={'transparent'}
            />
            <MainStack />
            <Toast />
            <ErrorModal />
          </NavigationContainer>
        </SafeAreaView>
      </PersistGate>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
