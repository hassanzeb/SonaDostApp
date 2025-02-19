import React from 'react';
import {ActivityIndicator, StyleSheet} from 'react-native';
import {vh} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const Loading = ({size = 'large', color}) => {
  return (
    <ActivityIndicator
      color={color ? color : COLORS.darkBlue}
      style={styles.container}
      size={size}
    />
  );
};
export default Loading;

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 2,
  },
});
