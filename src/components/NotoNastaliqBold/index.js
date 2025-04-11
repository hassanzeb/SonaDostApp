import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {COLORS} from '../../theme/colors';
import {fonts} from '../../assets/fonts';
import {vh} from '../../theme/dimenstion';
const NotoNastaliqBold = ({name, numberOfLines, style}) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.textStyle, style]}
      allowFontScaling={false}>
      {name}
    </Text>
  );
};

export default NotoNastaliqBold;

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: fonts.NotoNastaliqUrdu.bold,
    textAlign: 'center',
    color: COLORS.textColor,
    fontSize: vh * 1.3,
  },
});
