import React, {useState} from 'react';
import {View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {vw, vh} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import DMSansRegular from '../DMSansRegular';
import DMSansBold from '../DMSansBold';
import DMSansMedium from '../DMSansMedium';

const SemiCircularWidget = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handlePress = index => {
    setSelectedIndex(index);
  };

  const radius = 40 * vw;
  const centerX = 50 * vw;
  const centerY = 30 * vh;

  const angles = [
    {number: 0.08, label: 'ADASDASda', value: 'PKR 500,000'},
    {number: 0.2, label: '!@#!@31231', value: 'PKR 500,001'},
    {number: 0.32, label: 'ASDASDAWDASDa', value: 'PKR 500,002'},
    {number: 0.44, label: '1231231231', value: 'PKR 500,003'},
    {number: 0.56, label: '!@#!@31231', value: 'PKR 500,004'},
    {number: 0.68, label: '!@#!@31231', value: 'PKR 500,005'},
    {number: 0.8, label: '!@#!@31231', value: 'PKR 500,006'},
    {number: 0.92, label: '!@#!@31231', value: 'PKR 500,007'},
  ].map(fraction => ({
    ...fraction,
    calculation: Math.PI * fraction?.number,
  }));

  const positions = angles.map(angle => ({
    left: centerX + radius * Math.cos(angle?.calculation),
    top: centerY - radius * Math.sin(angle?.calculation),
  }));

  return (
    <View style={styles.container}>
      {positions.map((pos, index) => (
        <View
          key={index}
          style={[styles.iconWrapper, {left: pos.left, top: pos.top}]}>
          {index == 3 ? (
            <View style={styles.arcView}>
              <Image style={styles.arcIcon} source={icons.arc} />
              <View style={styles.contentViewInArc}>
                <DMSansMedium style={styles.valueInArc} name={'45%'} />
                <DMSansMedium style={styles.valueInArc} name={'May'} />
              </View>
            </View>
          ) : index == 4 ? null : (
            <TouchableOpacity
              onPress={() => handlePress(index)}
              style={styles.circleWrapper}>
              <View
                style={[
                  styles.circle,
                  {
                    backgroundColor:
                      index < 4
                        ? COLORS.meterIconColorRight
                        : COLORS.meterIconColorLeft,
                  },
                ]}>
                <Image
                  style={styles.meterIcon}
                  source={
                    index < 4 ? icons.meterLeftIcon : icons.meterRightIcon
                  }
                />
              </View>
            </TouchableOpacity>
          )}
        </View>
      ))}
      <View style={styles.lineView}>
        <Image style={styles.meterLines} source={icons.meterLines} />
        <Image style={styles.meterCenter} source={icons.meterCenterIcon} />
        <DMSansRegular
          style={styles.heading}
          name={angles[selectedIndex].label}
        />
        <DMSansBold style={styles.amount} name={angles[selectedIndex].value} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: vh * 35,
  },
  iconWrapper: {
    position: 'absolute',
    alignItems: 'center',
  },
  circleWrapper: {position: 'absolute'},
  circle: {
    width: 10 * vw,
    height: 10 * vw,
    borderRadius: (vw * 10) / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  meterIcon: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  meterLines: {
    height: vh * 13,
    top: vh * 18,
    left: vw * 20,
    resizeMode: 'contain',
    tintColor: COLORS.black,
    width: vw * 60,
  },
  lineView: {
    width: '100%',
    position: 'absolute',
  },
  meterCenter: {
    height: vh * 3,
    resizeMode: 'contain',
    width: vw * 10,
    alignSelf: 'center',
    top: vh * 7,
  },
  heading: {
    fontSize: vh * 1.5,
    top: vh * 7.5,
  },
  amount: {
    top: vh * 8,
    fontSize: vh * 2.5,
  },
  arcView: {
    width: vw * 30,
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 5.5,
    right: vw * 22,
  },
  arcIcon: {
    resizeMode: 'stretch',
    width: '100%',
    height: '100%',
  },
  contentViewInArc: {
    paddingHorizontal: vw * 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'absolute',
  },
  valueInArc: {
    color: COLORS.white,
  },
});

export default SemiCircularWidget;
