import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import { DetailsContainer, IconButton, NoNotificationFound } from '../../components';
import { icons } from '../../assets';

const NewOrdersView = ({ newOrdersData, getDetails }) => {  
  const renderItem = ({ item, index }) => { 
    return (
      <DetailsContainer totalPendingIcon={icons.tickCircle} expandable showSerialNumber
      title={'Sales Order'} details={getDetails(item)} index={index} 
      description={item?.description} read={item?.read} 
      issuedDate={item?.issuedDate}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={newOrdersData}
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

export default NewOrdersView;
