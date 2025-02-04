import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DMSansMedium, NotoNastaliqMedium, TableView} from '../../components';

const SalesCurrentMonthView = ({data, header}) => {
  return (
    <View style={styles.container}>
      <TableView data={data} headers={header} />
      <View style={styles.footer}>
        <DMSansMedium style={styles.total} name={'Total Sales'} />
        <DMSansMedium style={styles.total} name={'85'} />
      </View>
      <NotoNastaliqMedium
        style={styles.urduText}
        name={'نوٹ:مقدار میٹرک ٹن میں ہے اور سیلز ماہ کے آج کے دن تک ہے۔'}
      />
    </View>
  );
};

export default SalesCurrentMonthView;
