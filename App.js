import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  UIManager,
} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import SalesOfficerDashboard from './src/screens/SalesOfficerDashboard';

const App = () => {
  if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
  ) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
  return (
    // <Provider store={store}>
    //   <PersistGate persistor={persistor} loading={null}>
    //     <SafeAreaView style={styles.container}>
    //       <StatusBar
    //         barStyle="light-content"
    //         translucent={true}
    //         backgroundColor="transparent"
    //       />
    //       <NavigationContainer>
    //         <MainStack />
    //       </NavigationContainer>
    //     </SafeAreaView>
    //   </PersistGate>
    // </Provider>
    <SalesOfficerDashboard/>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
