import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import DMSansMedium from '../DMSansMedium';
import NotoNastaliqMedium from '../NotoNastaliqMedium';

const NoData = () => {
  return (
    <View style={styles.contaienr}>
      <Image style={styles.noDataIcon} source={icons.noData} />
      <DMSansMedium
        style={[styles.noDataText, {marginTop: vh * 1.5}]}
        name={'No Data Found'}
      />
      <NotoNastaliqMedium
        style={styles.noDataText}
        name={'کوئی ڈیٹا نہیں ملا'}
      />
    </View>
  );
};
export default NoData;

const styles = StyleSheet.create({
  contaienr: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vh * 3,
  },
  noDataIcon: {
    height: vh * 6,
    width: vw * 15,
    resizeMode: 'contain',
  },
  noDataText: {
    width: '80%',
    fontSize: vh * 1.7,
  },
});
