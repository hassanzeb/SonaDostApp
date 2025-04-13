import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import { DetailsContainer, Loading, NoNotificationFound } from '../../components';
import { icons } from '../../assets';

const InvoiceNotificationView = ({ data, getInvoiceDetails, toggleAccordion, loading }) => {  
  const renderItem = ({ item, index }) => { 
    return (
      <DetailsContainer totalPendingIcon={icons.tickCircle} showSerialNumber
      title={'Invoice'} details={getInvoiceDetails(item)} index={index} 
      description={`Invoice Number ${item?.INVNO} at ${item?.WAREH} has been created on ${item?.BILLDATE} of ${item?.QTY}`}
      read={item?.READDATE} onToggle={() => toggleAccordion(index)}
      issuedDate={item?.BILLDATE} isExpanded={item?.isOpen} expandable isBold
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => item.ROWID.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
        loading ? Loading :
        <NoNotificationFound urduTitle="منسوخ شدہ آرڈر کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />}
      />
    </View>
  );
};

export default InvoiceNotificationView;
