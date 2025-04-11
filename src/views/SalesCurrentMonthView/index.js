import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DMSansMedium, NotoNastaliqMedium, TableView} from '../../components';

const SalesCurrentMonthView = ({data, header, returnSum, loading}) => {
  return (
    <View style={styles.container}>
      <TableView
        loading={loading}
        ListFooterComponent={
          !loading && (
            <>
              <View style={styles.footer}>
                <DMSansMedium style={styles.total} name={'Total Sales'} />
                <DMSansMedium style={styles.total} name={returnSum()} />
              </View>
              <NotoNastaliqMedium
                style={styles.urduText}
                name={
                  'نوٹ:مقدار میٹرک ٹن میں ہے اور سیلز ماہ کے آج کے دن تک ہے۔'
                }
              />
            </>
          )
        }
        data={data}
        headers={header}
      />
    </View>
  );
};

export default SalesCurrentMonthView;
