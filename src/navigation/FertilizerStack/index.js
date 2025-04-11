import {createStackNavigator} from '@react-navigation/stack';
import Fertilizer from '../../screens/Fertilizer';
import FfcZinc from '../../screens/FfcZinc';
import FfcDap from '../../screens/FfcDap';
import FfcSop from '../../screens/FfcSop';
import SonaBoron from '../../screens/SonaBoron';
import SonaUrea from '../../screens/SonaUrea';
import FfcMop from '../../screens/FfcMop';
import NavigationOptions from '../NavigationOptions';

const FertilizerStack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator initialRouteName={'Ffc'} screenOptions={NavigationOptions}>
      <Stack.Screen name="Ffc" component={Fertilizer} />
      <Stack.Screen name="FfcZinc" component={FfcZinc} />
      <Stack.Screen name="FfcDap" component={FfcDap} />
      <Stack.Screen name="FfcSop" component={FfcSop} />
      <Stack.Screen name="FfcMop" component={FfcMop} />
      <Stack.Screen name="FfcSonaBoron" component={SonaBoron} />
      <Stack.Screen name="FfcSonaUrea" component={SonaUrea} />
    </Stack.Navigator>
  );
};
export default FertilizerStack;
