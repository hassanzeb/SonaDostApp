import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {SingleRequestView} from '../../components';

const QuotaSummaryView = ({data, apiData, onSelectDate, onPressView}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleRequestView
        key={index}
        onPressButton={onPressView}
        iconInCircleView={icons.dealer}
        titleValue={'Fahad Enterprises (1024872)'}
        title={'Dealer Name'}
        leftIcon={icons.productQty}
        leftTitle={'Allocated Quota'}
        leftTitleValue={'1,950.00 MT'}
        rightIcon={icons.coins}
        rightTitle={'Available Quota'}
        rightTitleValue={'1,150.00 MT'}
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
        keyExtractor={item => item?.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default QuotaSummaryView;
