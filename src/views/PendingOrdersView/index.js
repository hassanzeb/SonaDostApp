import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  TableView,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
} from '../../components';
const PendingOrdersView = ({
  headers,
  onPressEyeIcon,
  data,
  loading,
  getSum,
}) => {
  const headerComponent = () => {
    return (
      <>
        <NotoNastaliqSemiBold
          name={'تفصیل دیکھنے کیلئے کسی عنوان پر ٹیپ کریں'}
          style={styles.totalText}
        />
      </>
    );
  };

  return (
    <View style={styles.container}>
      <TableView
        onPressDetails={onPressEyeIcon}
        headers={headers}
        data={data}
        loading={loading}
        headerComponent={headerComponent}
      />
      {!loading && data?.length > 0 && (
        <View style={styles.footer}>
          <DMSansSemiBold style={styles.totalText} name={'Total (MT)'} />
          <DMSansSemiBold style={styles.totalText} name={getSum()} />
        </View>
      )}
    </View>
  );
};

export default PendingOrdersView;
