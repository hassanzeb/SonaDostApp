import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {DMSansBold, DMSansMedium, DMSansRegular} from '../../../components';
import {icons} from '../../../assets';

const SingleContactOfficerView = ({ttile, name, cell, email, onPressItem}) => {
  return (
    <View style={styles.container}>
      <View style={styles.borderRadiusContainer}></View>
      <DMSansBold style={styles.headingStyle} name={ttile} />
      <DMSansMedium style={styles.personName} name={name} />
      <DMSansMedium style={styles.cellNo} name={`Cell No:${cell}`} />
      <DMSansMedium style={styles.email} name={`Email: ${email}`} />
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onPressItem('call', cell)}
          activeOpacity={0.8}
          style={styles.tocuhableItem}>
          <Image style={styles.iconStyle} source={icons.call} />
          <DMSansRegular style={styles.iconTextStyle} name={'Call'} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onPressItem('sms', cell)}
          activeOpacity={0.8}
          style={styles.tocuhableItem}>
          <Image style={styles.iconStyle} source={icons.message} />
          <DMSansRegular style={styles.iconTextStyle} name={'Message'} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onPressItem('mail', email)}
          activeOpacity={0.8}
          style={styles.tocuhableItem}>
          <Image style={styles.iconStyle} source={icons.email} />
          <DMSansRegular style={styles.iconTextStyle} name={'Mail'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default SingleContactOfficerView;

const styles = StyleSheet.create({
  container: {
    borderRadius: vw * 4,
    marginTop: vh * 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 3,
  },
  borderRadiusContainer: {
    borderRadius: vw * 4,
  },
  headingStyle: {
    fontSize: vh * 2.4,
  },
  personName: {
    fontSize: vh * 1.6,
    marginTop: vh * 0.5,
  },
  cellNo: {
    marginTop: vh * 2,
    fontSize: vh * 1.8,
  },
  email: {
    fontSize: vh * 1.8,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginTop: vh * 2,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tocuhableItem: {
    borderRadius: vw * 5,
    width: '30%',
    justifyContent: 'center',
    paddingVertical: vh,
    alignItems: 'center',
    borderColor: COLORS.black + '44',
    borderWidth: 1,
  },
  iconStyle: {
    height: vh * 4,
    width: '50%',
    resizeMode: 'contain',
  },
  iconTextStyle: {marginTop: vh, fontSize: vh * 1.6},
});
