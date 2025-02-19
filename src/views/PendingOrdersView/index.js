import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  TableView,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
  Loading,
} from '../../components';

const PendingOrdersView = ({
  headers,
  onPressEyeIcon,
  data,
  loading,
  getSum,
}) => {
  return (
    <View style={styles.container}>
      <NotoNastaliqSemiBold
        name={'تفصیل دیکھنے کیلئے کسی عنوان پر ٹیپ کریں'}
        style={styles.totalText}
      />
      <TableView
        onPressDetails={onPressEyeIcon}
        headers={headers}
        data={data}
        loading={loading}
      />
      {!loading && (
        <View style={styles.footer}>
          <DMSansSemiBold style={styles.totalText} name={'Total (MT)'} />
          <DMSansSemiBold style={styles.totalText} name={getSum()} />
        </View>
      )}
    </View>
  );
};

export default PendingOrdersView;
