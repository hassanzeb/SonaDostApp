import React from 'react';
import styles from './style';
import {DMSansMedium, NotoNastaliqMedium, TableView} from '../../components';
import {View} from 'react-native';

const SalesProifleView = ({data, header}) => {
  return (
    <View style={styles.container}>
      <TableView data={data} headers={header} />
      <View style={styles.footer}>
        <DMSansMedium style={styles.total} name={'Total Sales'} />
        <DMSansMedium style={styles.total} name={'85'} />
        <DMSansMedium style={styles.total} name={'85'} />
      </View>
      <NotoNastaliqMedium
        style={styles.urduText}
        name={'نوٹ: مقدار میٹرک ٹن میں ہے اور سیلز ماہ/سال کے آج کے دن تک ہے۔'}
      />
    </View>
  );
};

export default SalesProifleView;
