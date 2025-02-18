import React from 'react';
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';

const QuotaSummaryView = ({data}) => {
  const renderItem = ({item, index}) => {
    return (
      <SummaryContainer
        key={index}
        title={'Dealer Name'}
        subtitle={item?.dealerId}
        status={'View'}
        statusColor={COLORS.view}
        details={[
          {
            label: 'Allocated Quota',
            value: item?.allocatedQuota,
            icon: icons.quota,
          },
          {
            label: 'Available Quota',
            value: item?.availableQuota,
            icon: icons.coins,
          },
        ]}
      />
    );
  };
  return (
    <View style={styles.container}>
       <FlatList
      data={data}
      keyExtractor={(item) => item?.id}
      renderItem={renderItem}
    />
    </View>   
  );
};

export default QuotaSummaryView;
