import {Linking} from 'react-native';

const useOftLinkViewModel = () => {
  const onPressHBLAndroid = () =>
    Linking.openURL(
      'https://play.google.com/store/apps/details?id=com.hbl.bbcustomerapp&hl=en',
    );
  const onPressHBLIos = () =>
    Linking.openURL(
      'https://apps.apple.com/us/app/konnect-by-hbl/id1404206729',
    );
  const onPressMcbAndroid = () =>
    Linking.openURL(
      'https://play.google.com/store/apps/details?id=com.mcb.mcblive&hl=en',
    );

  const onPressMcbIos = () =>
    Linking.openURL('https://apps.apple.com/us/app/mcb-live/id1584933248');

  return {
    functions: {
      onPressHBLAndroid,
      onPressHBLIos,
      onPressMcbAndroid,
      onPressMcbIos,
    },
  };
};
export default useOftLinkViewModel;
