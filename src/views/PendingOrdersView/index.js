import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';
import { UrduTextContainer, TableView, DMSansSemiBold } from '../../components';

const PendingOrdersView = ({headers, ordersData}) => {
  return (
    <View style={styles.container}>
        <View>
        <UrduTextContainer urduText={'تفصیل دیکھنے کیلئے کسی عنوان پر ٹیپ کریں'} />
        <TableView headers={headers} data={ordersData} />
        </View>
      
      <View style={styles.footer}>
        <DMSansSemiBold
            style={styles.totalText}
            name={'Total (MT)'}
        />
        <DMSansSemiBold
            style={styles.totalText}
            name={'15.0'}
        />
      </View>
    </View>
  );
};

export default PendingOrdersView;
