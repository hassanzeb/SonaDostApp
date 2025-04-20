import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import NotoNastaliqBold from '../NotoNastaliqBold';
import {vh, vw} from '../../theme/dimenstion';

const NoNotificationFound = ({urduTitle}) => {
  return (
    <View style={styles.container}>
      <Image source={icons.notificationBing} style={styles.iconStyle} />
      <NotoNastaliqBold style={styles.titleUrdu} name={urduTitle} />
    </View>
  );
};

export default NoNotificationFound;

const styles = StyleSheet.create({
  container: {
    height: vh * 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    height: vh * 10,
    width: vw * 20,
    resizeMode: 'contain',
  },
  titleUrdu: {
    fontSize: vw * 4,
  },
});
