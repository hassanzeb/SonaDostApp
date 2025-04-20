import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {Loading, NoData, SingleRequestView} from '../../components';

const QuotaSummaryView = ({data, onPressView, loading}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleRequestView
        key={index}
        onPressButton={() => onPressView(item)}
        iconInCircleView={icons.dealer}
        titleValue={`${item?.Name}-(${item?.Customer})`}
        title={'Dealer Name'}
        leftIcon={icons.productQty}
        leftTitle={'Allocated Quota'}
        leftTitleValue={item?.Allocated + ' MT'}
        rightIcon={icons.coins}
        rightTitle={'Available Quota'}
        rightTitleValue={item?.Available + ' MT'}
        topSideButtonName={'View'}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default QuotaSummaryView;
