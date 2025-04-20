import React from 'react';
import {ActivityIndicator, StyleSheet} from 'react-native';
import {vh} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const Loading = ({size = 'large', color, containerStyle}) => {
  return (
    <ActivityIndicator
      color={color ? color : COLORS.darkBlue}
      style={[styles.container, containerStyle]}
      size={size}
    />
  );
};
export default Loading;

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 1.5,
  },
});
