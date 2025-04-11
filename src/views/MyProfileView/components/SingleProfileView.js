import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {vh, vw} from '../../../theme/dimenstion';
import {DMSansBold, DMSansMedium} from '../../../components';
import {COLORS} from '../../../theme/colors';

const SingleProfileView = ({icon, label, value}) => {
  return (
    <View style={styles.container}>
      <Image style={styles.iconStyle} source={icon} />
      <View style={styles.rightView}>
        <DMSansMedium
          style={styles.label}
          name={label && label?.toUpperCase()}
        />
        <DMSansBold style={styles.value} name={value && value?.toUpperCase()} />
      </View>
    </View>
  );
};
export default SingleProfileView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: vh * 2,
    width: '100%',
    alignItems: 'center',
  },
  iconStyle: {
    height: vh * 3,
    width: vw * 15,
    resizeMode: 'contain',
  },
  rightView: {
    width: '80%',
    marginLeft: vw * 3,
  },
  label: {
    color: COLORS.darkBlue,
    textAlign: 'left',
    fontSize: vh * 1.5,
  },
  value: {
    textAlign: 'left',
    fontSize: vh * 1.7,
  },
});
