import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import {cleanNumber} from '../../utils';
import moment from 'moment';

const CancelledOrderView = ({data, getDetails, toggleAccordion, loading}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Sales Order'}
        details={getDetails(item)}
        index={index}
        description={`Order #${item?.ORDERNO} (${item?.PROD}, Quantity: ${
          item?.QTY ? cleanNumber(item?.QTY) : '0'
        })Bags from ${item?.NAME} was cancelled on ${moment(
          item?.CANCDATE,
          'DDMMYYYY',
        ).format('DD-MM-YYYY')}.`}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="منسوخ شدہ آرڈر کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default CancelledOrderView;
