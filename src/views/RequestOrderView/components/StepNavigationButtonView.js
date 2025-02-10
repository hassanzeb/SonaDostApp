import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {DMSansBold} from '../../../components';

const StepNavigationButtonView = ({handleNext}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleNext} style={styles.next}>
        <DMSansBold name="Next" style={styles.nextText} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.cancel}>
        <DMSansBold style={styles.cancelText} name="Cancel" />
      </TouchableOpacity>
    </View>
  );
};

export default StepNavigationButtonView;

const styles = StyleSheet.create({
  container: {
    gap: vh * 1.5,
  },
  next: {
    backgroundColor: COLORS.orange,
    paddingVertical: vh * 1.5,
    borderRadius: vw * 3,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  nextText: {
    fontSize: vh * 2,
    color: COLORS.white,
  },
  cancelText: {
    fontSize: vh * 2,
    color: COLORS.black + 80,
  },
  cancel: {
    backgroundColor: COLORS.grey,
    padding: vw * 1.5,
    borderRadius: vw * 3,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: vh * 1.5,
  },
});
