import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import { DetailsContainer, IconButton, NoNotificationFound } from '../../components';
import { icons } from '../../assets';

const InvoiceNotificationView = ({ data, getInvoiceDetails, toggleAccordion }) => {  
  const renderItem = ({ item, index }) => { 
    return (
      <DetailsContainer totalPendingIcon={icons.tickCircle} showSerialNumber
      title={'Invoice'} details={getInvoiceDetails(item)} index={index} 
      description={item?.description} read={item?.read} onToggle={() => toggleAccordion(index)}
      issuedDate={item?.issuedDate} isExpanded={item?.isOpen} expandable isBold
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<NoNotificationFound urduTitle="منسوخ شدہ آرڈر کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />}
      />
      <IconButton
        buttonName={'Back'}
        icon={icons.forwardArrow}
        containerStyle={styles.button}
      />
    </View>
  );
};

export default InvoiceNotificationView;
