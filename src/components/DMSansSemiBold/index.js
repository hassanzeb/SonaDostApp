import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {COLORS} from '../../theme/colors';
import {fonts} from '../../assets/fonts';
import {vh} from '../../theme/dimenstion';
const DMSansSemiBold = ({name, numberOfLines, style}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.textStyle, style]}
      allowFontScaling={false}>
      {name}
    </Text>
  );
};

export default DMSansSemiBold;

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: fonts.DMSans.semibold,
    textAlign: 'center',
    color: COLORS.textColor,
    fontSize: vh * 1.3,
  },
});
