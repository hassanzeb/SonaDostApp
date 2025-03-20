import React from 'react';
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import DatePicker from '../../components/DatePicker';

const QuotaSummaryView = ({data, apiData, onSelectDate}) => {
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
      keyExtractor={(item) => item?.id}
      renderItem={renderItem}
    />
    </View>   
  );
};

export default QuotaSummaryView;
