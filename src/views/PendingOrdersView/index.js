import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  TableView,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
} from '../../components';

const PendingOrdersView = ({headers, ordersData, onPressEyeIcon}) => {
  return (
    <View style={styles.container}>
      <View>
        <NotoNastaliqSemiBold
          name={'تفصیل دیکھنے کیلئے کسی عنوان پر ٹیپ کریں'}
          style={styles.totalText}
        />
        <TableView
          onPressDetails={onPressEyeIcon}
          headers={headers}
          data={ordersData}
          cellWidth={'20%'}
        />
      </View>
      <View style={styles.footer}>
        <DMSansSemiBold style={styles.totalText} name={'Total (MT)'} />
        <DMSansSemiBold style={styles.totalText} name={'15.0'} />
      </View>
    </View>
  );
};

export default PendingOrdersView;
