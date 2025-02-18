import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {persistor, store} from './src/redux';
import {PersistGate} from 'redux-persist/integration/react';
import MainStack from './src/navigation/MainStack';
import RequestForApproval from './src/screens/RequestForApproval';
import QuotaSummary from './src/screens/QuotaSummary';
import QuotaSummaryList from './src/screens/QuotaSummaryList';

const App = () => {
  return (
    <QuotaSummaryList/>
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
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});