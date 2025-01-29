import React from 'react';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import DMSansSemiBold from '../DMSansSemiBold';

const IconButton = ({
  containerStyle,
  iconStyle,
  icon,
  buttonName,
  buttonNameStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.container, containerStyle]}>
      <Image style={[styles.iconStyle, iconStyle]} source={icon} />
      <DMSansSemiBold
        style={[styles.buttonNameText, buttonNameStyle]}
        name={buttonName}
      />
    </TouchableOpacity>
  );
};
export default IconButton;

const styles = StyleSheet.create({
  container: {
    width: '84%',
    flexDirection: 'row',
    marginTop: vh,
    alignSelf: 'center',
    height: vh * 5.7,
    borderRadius: vw * 7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.buttonColorLight,
  },
  iconStyle: {
    height: vh * 6,
    width: vw * 6,
    resizeMode: 'contain',
  },
  buttonNameText: {
    fontSize: vh * 1.7,
    marginLeft: vw * 3,
    color: COLORS.white,
  },
});
