import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {HeaderQuota, SingleAvailableView} from './components';
import { Loading } from '../../components';

const AvailableQuotaView = ({data, series, seriesAvailable,loading}) => {
  const renderItem = ({item}) => (
    <SingleAvailableView
      name={item?.name}
      allocated={item?.allocated}
      remaining={item?.remaining}
    />
  );
  const renderListHeader = () => (
    <HeaderQuota
      dealerName={data?.dealer?.name}
      dealerId={data?.dealer?.id}
      location={data?.dealer?.location}
      total={data?.quota?.total}
      available={data?.quota?.available}
      series={series}
      seriesAvailable={seriesAvailable}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
      ListEmptyComponent={loading && Loading}
        ListHeaderComponent={!loading && renderListHeader}
        data={data?.products}
        keyExtractor={data?.products?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AvailableQuotaView;
