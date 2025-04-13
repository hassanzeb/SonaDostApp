import React, {useState} from 'react';
import {View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {vw, vh} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import {icons, meterIcons} from '../../assets';
import DMSansRegular from '../DMSansRegular';
import DMSansBold from '../DMSansBold';
import DMSansMedium from '../DMSansMedium';

const SemiCircularWidget = ({onPress}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handlePress = index => {
    setSelectedIndex(index);
  };
  const radius = 39 * vw;
  const centerX = 46 * vw;
  const centerY = 12 * vh;

  const angles = [
    {
      number: 0,
      label: 'DCF',
      value: 'PKR 500,003',
      icon: meterIcons.meterIcon6,
      button: 'Top-up Request',
      to: 'TopUpRequest',
    },
    {
      number: 0.143,
      label: 'Credit',
      value: 'PKR 500,000',
      icon: meterIcons.meterIcon5,
      button: 'Top-up Request',
      to: 'TopUpRequest',
    },
    {
      number: 0.286,
      label: 'Cash',
      value: 'PKR 500,001',
      icon: meterIcons.meterIcon4,
      button: 'Top-up Request',
      to: 'TopUpRequest',
    },
    {
      number: 0.429,
      label: '1231231231',
      value: 'PKR 500,002',
      icon: meterIcons.meterIcon4,
    },
    {
      number: 0.571,
      label: '!@#!@31231',
      value: 'PKR 500,004',
      icon: meterIcons.meterIcon5,
    },
    {
      number: 0.714,
      label: 'Sales Order Request Pending',
      value: '100',
      icon: meterIcons.meterIcon3,
      button: 'Sales Order Request',
      to: 'SalesOrderRequest',
      params: 'Pending',
    },
    {
      number: 0.857,
      label: 'Sales Order Request Approved',
      value: '20',
      icon: meterIcons.meterIcon2,
      button: 'Sales Order Request',
      to: 'SalesOrderRequest',
      params: 'Approved',
    },
    {
      number: 1,
      label: 'Pending Sales Order',
      value: '10',
      icon: meterIcons.meterIcon1,
      button: 'Sales Order Request',
      to: 'SalesOrderRequest',
      params: 'Rejected',
    },
  ].map(fraction => ({
    ...fraction,
    calculation: Math.PI * fraction?.number,
  }));

  const positions = angles.map(angle => ({
    ...angle,
    left: centerX + radius * Math.cos(angle?.calculation),
    top: centerY - radius * Math.sin(angle?.calculation),
  }));

  return (
    <View style={styles.container}>
      {positions.map((pos, index) => (
        <View
          key={index}
          style={[
            styles.iconWrapper,
            {left: pos.left, top: pos.top, zIndex: 2},
          ]}>
          {index === 3 ? (
            <View style={styles.arcView}>
              <Image style={styles.arcIcon} source={icons.arc} />
              <View style={styles.contentViewInArc}>
                <DMSansMedium style={styles.valueInArc} name={'45%'} />
                <DMSansMedium style={styles.valueInArc} name={'May'} />
              </View>
            </View>
          ) : index === 4 ? null : (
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
                <Image style={styles.meterIcon} source={pos?.icon} />
              </View>
            </TouchableOpacity>
          )}
        </View>
      ))}

      <View style={styles.lineView}>
        <Image style={styles.meterLines} source={icons.meterLines} />
        <View style={styles.bottomSpace}>
          <Image
            style={styles.meterCenter}
            source={angles[selectedIndex].icon}
          />
          <DMSansRegular
            style={styles.heading}
            name={angles[selectedIndex].label}
          />
          <DMSansBold
            style={styles.amount}
            name={angles[selectedIndex].value}
          />
          <TouchableOpacity style={styles.reqButton} onPress={() => {
            onPress(angles[selectedIndex].to, angles[selectedIndex].params)}}
          >
            <DMSansBold
            style={styles.heading}
            name={angles[selectedIndex].button}
          />     
          </TouchableOpacity>
        </View>        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: vh * 15,
    marginBottom: vh * 2,
  },
  headingContainer: {
    alignItems: 'center',
    marginBottom: vh * 2,
  },
  headingText: {
    fontSize: vh * 2.5,
    color: COLORS.black,
  },
  subHeadingText: {
    fontSize: vh * 1.8,
    color: COLORS.black,
    marginTop: vh * 1,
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
    zIndex: 3,
  },
  meterIcon: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  meterLines: {
    height: vh * 13,
    left: vw * 15,
    resizeMode: 'stretch',
    tintColor: COLORS.black + '33',
    width: vw * 60,
  },
  lineView: {
    width: '100%',
    position: 'absolute',
  },
  meterCenter: {
    tintColor: COLORS.black,
    height: vh * 3,
    resizeMode: 'contain',
    width: vw * 10,
    alignSelf: 'center',
  },
  heading: {
    fontSize: vh * 1.5,
  },
  amount: {
    fontSize: vh * 2.5,
  },
  arcView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 5.7,
    width: vw * 40,
    position: 'absolute',
    right: -vw * 11.1,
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
  bottomSpace: {
    bottom: vh * 8,
  },
  reqButton:{
    borderWidth: 1,
    borderColor: COLORS.black,
    borderRadius: vh * 4,
    width: '44%',
    alignSelf: 'center',
    padding: '3%',
    marginTop: vh,
  },
});

export default SemiCircularWidget;
