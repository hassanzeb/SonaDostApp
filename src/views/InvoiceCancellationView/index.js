import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import moment from 'moment';

const InvoiceCancellationView = ({
  data,
  getDetails,
  toggleAccordion,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Invoice Cancellation'}
        details={getDetails(item)}
        index={index}
        description={`Invoice #${item.INVNO} was cancelled on ${moment(
          item.CANCELDAT,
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
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="منسوخ شدہ انوائس کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default InvoiceCancellationView;
