import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {Loading, NoData, SingleRequestView} from '../../components';

const QuotaSummaryView = ({
  data,
  apiData,
  onSelectDate,
  onPressView,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleRequestView
        key={index}
        onPressButton={()=>onPressView(item)}
        iconInCircleView={icons.dealer}
        titleValue={`${item?.CustomerName}-(${item?.Customer})`}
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
      <View style={styles.row}>
        <DatePicker
          value={apiData?.from}
          onSelectValue={date => onSelectDate(date, 'from')}
          containerStyle={styles.valuePicker}
          placeholder={'Start Date'}
          label={'Start Date'}
        />
        <DatePicker
          value={apiData?.to}
          onSelectValue={date => onSelectDate(date, 'to')}
          containerStyle={styles.valuePicker}
          placeholder={'End Date'}
          label={'End Date'}
        />
      </View>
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
