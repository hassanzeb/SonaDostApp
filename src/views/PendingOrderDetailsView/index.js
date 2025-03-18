import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansSemiBold,
  Loading,
  NoData,
} from '../../components';
import moment from 'moment';

const PendingOrderDetailsView = ({
  pendingDetails,
  toggleAccordion,
  data,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        details={pendingDetails(item)}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
        title={item?.PROD ?? '--'}
        expandable
        isBold
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
      />
      {data?.length > 0 && (
        <DMSansSemiBold
          style={styles.timestamp}
          name={`As on ${moment().format('MMMM DD, YYYY hh:m:ss A')}`}
        />
      )}
    </View>
  );
};

export default PendingOrderDetailsView;
