import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  HeaderQuota,
  SingleAvailableView,
} from '../AvailableQuotaView/components';
import {Loading} from '../../components';

const AvailableQuotaForAllProductsView = ({data, pieData, loading}) => {
  const renderItem = ({item}) => (
    <SingleAvailableView
      name={item?.name}
      allocated={parseFloat(item?.Allocated) || 0}
      available={parseFloat(item?.Available) || 0}
      consumed={parseFloat(item?.Consumed) || 0}
    />
  );

  const renderListHeader = () => (
    <HeaderQuota
      totalQuota={data?.totalAllocated}
      dealerName={data?.Customer}
      dealerId={data?.CustomerName}
      pieData={pieData}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        ListFooterComponent={loading && Loading}
        ListHeaderComponent={renderListHeader}
        data={data?.Products}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AvailableQuotaForAllProductsView;
