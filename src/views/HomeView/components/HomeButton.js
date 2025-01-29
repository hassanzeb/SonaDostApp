import React from 'react';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {DMSansBold} from '../../../components';
import {icons} from '../../../assets';

const HomeButton = ({buttonName, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.container}>
      <DMSansBold style={styles.buttonName} name={buttonName} />
      <Image style={styles.arrowNext} source={icons.arrowNext} />
    </TouchableOpacity>
  );
};
export default HomeButton;

const styles = StyleSheet.create({
  container: {
    width: '47%',
    height: vh * 5.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: vw * 4,
    paddingRight: vw * 3,
    borderRadius: vw * 7,
    backgroundColor: COLORS.white,
  },
  buttonName: {
    fontSize: vh * 1.6,
  },
  arrowNext: {
    height: vh * 2,
    width: vw * 4,
    resizeMode: 'contain',
  },
});
