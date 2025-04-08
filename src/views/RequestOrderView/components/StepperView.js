import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {icons} from '../../../assets';
import {DMSansSemiBold} from '../../../components';

const StepperView = ({steps, currentStep, handleOrderDetail}) => {
  const handleNavigation = e => {
    handleOrderDetail({step: e});
  };
  return (
    <View style={styles.container}>
      {steps?.map((step, index) => {
        const stepStr = currentStep?.toString();
        const [mainStep, subStep] = stepStr?.split('.')?.map(Number);
        const isActive = index < mainStep - 1 || stepStr == 4.1;
        return (
          <View key={index}>
            <View style={styles.singleContainer}>
              {index !== 0 && (
                <View style={styles.lineView}>
                  <View style={styles.overLayView}>
                    {step?.components?.map((_, i) => {
                      let isPartialActive =
                        (i < subStep - 1 && mainStep - 1 === index) || isActive;
                      const itemWidth = `${100 / step?.components?.length}%`;
                      return (
                        isPartialActive && (
                          <View
                            style={[
                              styles.activeLine,
                              {
                                width: itemWidth,
                              },
                            ]}
                            key={Math.random()}
                          />
                        )
                      );
                    })}

                    <View />
                  </View>
                </View>
              )}
              <TouchableOpacity
                disabled={index >= mainStep - 1}
                onPress={() => handleNavigation(index + 1.1)}
                style={[
                  styles.circleView,
                  isActive && {backgroundColor: COLORS.green},
                ]}>
                <Image
                  style={[
                    styles.tickIcon,
                    !isActive && {tintColor: COLORS.tintColor},
                  ]}
                  source={icons.stepperTick}
                />
              </TouchableOpacity>
            </View>
            <DMSansSemiBold
              style={[styles.stepperText, index !== 0 && {left: vw * 9}]}
              name={step?.label}
            />
          </View>
        );
      })}
    </View>
  );
};

export default StepperView;

const styles = StyleSheet.create({
  singleContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: vh,
  },
  circleView: {
    width: vw * 8,
    height: vw * 8,
    borderRadius: (vw * 8) / 2,
    backgroundColor: COLORS.darkGrey,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lineView: {
    width: vw * 17,
    height: vh * 0.5,
    backgroundColor: COLORS.darkGrey,
  },
  overLayView: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    position: 'absolute',
    backgroundColor: COLORS.darkGrey,
  },

  container: {
    flexDirection: 'row',
    paddingVertical: vh * 2,
  },
  activeLine: {height: '100%', backgroundColor: COLORS.green},

  tickIcon: {
    width: vw * 3.5,
    height: vw * 3.5,
  },
  stepperText: {
    textAlign: 'center',
  },
});
