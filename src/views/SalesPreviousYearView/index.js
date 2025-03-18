import React from 'react';
import styles from './style';
import {
  DMSansMedium,
  Loading,
  NotoNastaliqMedium,
  TableView,
} from '../../components';
import {View} from 'react-native';

const SalesPreviousYearView = ({
  data,
  header,
  loading,
  retrnSalesCountForMonthAndYear,
}) => {
  return (
    <View style={styles.container}>
      <TableView
        loading={loading}
        ListFooterComponent={
          <>
            {loading && <Loading />}
            {!loading && (
              <>
                <View style={styles.footer}>
                  <DMSansMedium style={styles.total} name={'Total Sales'} />
                  <DMSansMedium
                    style={styles.total}
                    name={retrnSalesCountForMonthAndYear('ytd')}
                  />
                  <DMSansMedium
                    style={styles.total}
                    name={retrnSalesCountForMonthAndYear()}
                  />
                </View>

                <NotoNastaliqMedium
                  style={styles.urduText}
                  name={
                    'نوٹ: مقدار میٹرک ٹن میں ہے اور سیلز ماہ/سال کے آج کے دن تک ہے۔'
                  }
                />
              </>
            )}
          </>
        }
        data={data}
        headers={header}
      />
    </View>
  );
};

export default SalesPreviousYearView;
