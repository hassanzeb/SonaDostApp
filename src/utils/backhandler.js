import {CommonActions} from '@react-navigation/native';
import {BackHandler} from 'react-native';

export const handleBackPressGlobal = (
  navigation,
  stackRoutes,
  currentActive,
) => {
  if (!stackRoutes || stackRoutes.length === 0) {
    return false;
  }
  if (currentActive?.name === 'Disclaimer') {
    BackHandler.exitApp();
    return true;
  }
  if (stackRoutes.length === 1) {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'HomeStack'}],
      }),
    );
  } else {
    navigation.goBack();
  }

  return true;
};
