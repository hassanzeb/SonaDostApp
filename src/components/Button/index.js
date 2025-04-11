import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import DMSansSemiBold from '../DMSansSemiBold';


const Button = ({
  onPress,
  containerStyle = {},
  buttonName,
  buttonTextStyle = {},
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.container, containerStyle]}>
      <DMSansSemiBold
        style={[styles.textStyle, buttonTextStyle]}
        name={buttonName}
      />
    </TouchableOpacity>
  );
};
export default Button;

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 1.5,
    marginBottom: vh * 1.5,
    backgroundColor: COLORS.buttonColor,
    height: vh * 6,
    borderRadius: vw * 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  textStyle: {
    color: COLORS.white,
    fontSize: vh * 1.5,
  },
});
