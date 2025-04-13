import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {DMSansBold} from '../../../components';
import LinearGradient from 'react-native-linear-gradient';

const StepNavigationButtonView = ({
  handleNext,
  handleCancelOrder,
  label,
  isDisabled,
  scrollToTop,
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={isDisabled ? COLORS.disabled : COLORS?.orangeGradient}
        style={styles.next}>
        <TouchableOpacity
          onPress={() => {
            scrollToTop();
            handleNext();
          }}
          style={styles.nextButton}
          disabled={isDisabled}>
          <DMSansBold
            name={label ? 'Submit' : 'Next'}
            style={styles.nextText}
          />
        </TouchableOpacity>
      </LinearGradient>
      <TouchableOpacity style={styles.cancel} onPress={handleCancelOrder}>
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
    borderRadius: vw * 3,
    width: '100%',
  },
  nextButton: {
    paddingVertical: vh * 1.5,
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
