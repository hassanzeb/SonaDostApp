import React from 'react';
import styles from './style';
import {
  DMSansMedium,
  Loading,
  NotoNastaliqMedium,
  TableView,
} from '../../components';
import {View} from 'react-native';

const SalesProifleView = ({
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
            {!loading && data?.length > 0 && (
              <>
                <View style={styles.footer}>
                  <DMSansMedium style={styles.total} name={'Total Sales'} />
                  <DMSansMedium
                    style={styles.total}
                    name={retrnSalesCountForMonthAndYear('month')}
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

export default SalesProifleView;
