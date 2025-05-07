import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {HeaderQuota, SingleAvailableView} from './components';

const AvailableQuotaView = ({data, pieData, product}) => {
  const renderItem = ({item}) => (
    <SingleAvailableView
      name={product?.label}
      allocated={parseFloat(item?.Allocated) || 0}
      available={parseFloat(item?.Available) || 0}
      consumed={parseFloat(item?.Consumed) || 0}
    />
  );
  const renderListHeader = () => (
    <HeaderQuota
      totalQuota={parseFloat(data?.Allocated) || 0}
      dealerName={data?.Customer}
      dealerId={data?.CustomerName}
      pieData={pieData}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={renderListHeader}
        data={[data]}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AvailableQuotaView;
