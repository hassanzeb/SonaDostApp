import React from 'react';
import {View} from 'react-native';
import styles from './style';
import {DMSansMedium, NotoNastaliqMedium, TableView} from '../../components';

const SalesPreviousYearView = ({data, header}) => {
  return (
    <View style={styles.container}>
      <TableView data={data} headers={header} />
      <View style={styles.footer}>
        <DMSansMedium style={styles.total} name={'Total Sales(Rs):'} />
        <DMSansMedium style={styles.total} name={'0'} />
        <DMSansMedium style={styles.total} name={'804'} />
      </View>
      <NotoNastaliqMedium
        style={styles.urduText}
        name={'نوٹ: مقدار میٹرک ٹن میں ہے۔'}
      />
    </View>
  );
};

export default SalesPreviousYearView;
