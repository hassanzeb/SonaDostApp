import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {vh} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const UrduTextContainer = () => {
  return <ScrollView style={styles.container}></ScrollView>;
};
export default UrduTextContainer;

const styles = StyleSheet.create({
  container: {
    height: vh * 35,
    backgroundColor: COLORS.white,
  },
});
