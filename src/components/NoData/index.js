import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import DMSansMedium from '../DMSansMedium';
import NotoNastaliqMedium from '../NotoNastaliqMedium';

const NoDataView = () => {
  return (
    <View style={styles.contaienr}>
      <Image source={icons.noData} />
      <DMSansMedium style={styles.noDataText} name={'No Data Found'} />
      <NotoNastaliqMedium
        style={styles.noDataText}
        name={'کوئی ڈیٹا نہیں ملا'}
      />
    </View>
  );
};
export default NoDataView;

const styles = StyleSheet.create({
  contaienr: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: vh * 3,
  },
  noDataIcon: {
    height: vh * 2.5,
    width: vw * 15,
    resizeMode: 'contain',
  },
  noDataText: {
    fontSize: vh * 1.7,
  },
});
