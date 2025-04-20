import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import NotoNastaliqRegular from '../NotoNastaliqRegular';

const UrduTextContainer = ({urduText}) => {
  return (
    <ScrollView
      style={styles.borderRadius}
      contentContainerStyle={styles.container}>
      <NotoNastaliqRegular style={styles.textColor} name={urduText} />
    </ScrollView>
  );
};
export default UrduTextContainer;

const styles = StyleSheet.create({
  container: {
    paddingVertical: vh * 2,
    paddingHorizontal: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: COLORS.white,
  },
  textColor: {
    textAlign: 'right',
    fontSize: vh * 1.6,
  },
  borderRadius: {
    borderRadius: vw * 5,
  },
});
