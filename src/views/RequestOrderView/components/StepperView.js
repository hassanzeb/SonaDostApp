import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {icons} from '../../../assets';
import {DMSansSemiBold} from '../../../components';

const StepperView = ({steps, currentStep}) => {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isActive = index < currentStep - 1;
        return (
          <View style={styles.stepperContainer} key={index}>
            <View style={styles.shapesContainer}>
              <View
                style={[
                  styles.circle,
                  isActive ? styles.activeCircle : styles.inactiveCircle,
                ]}>
                <Image source={icons.stepperTick} />
              </View>
              {index < steps.length - 1 && (
                <View
                  style={[styles.line, isActive ? styles.activeLine : null]}
                />
              )}
            </View>
            <DMSansSemiBold style={styles.stepperText} name={step?.label} />
          </View>
        );
      })}
    </View>
  );
};

export default StepperView;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: vh * 3,
  },
  stepperContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  shapesContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vh * 1,
  },
  circle: {
    width: vw * 8,
    height: vw * 8,
    borderRadius: vw * 4,
    backgroundColor: COLORS.grey,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inactiveCircle: {backgroundColor: COLORS.grey},
  activeCircle: {
    backgroundColor: COLORS.orange,
  },
  line: {
    height: vh * 0.5,
    width: vw * 19,
    backgroundColor: COLORS.grey,
  },
  activeLine: {
    backgroundColor: COLORS.orange,
    zIndex: 10,
  },
  stepperText: {
    width: vw * 15,
    textAlign: 'left',
    flexWrap: 'wrap',
  },
});
