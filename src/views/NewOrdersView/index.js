import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  IconButton,
  NoNotificationFound,
} from '../../components';
import {icons} from '../../assets';

const NewOrdersView = ({newOrdersData, getDetails, toggleAccordion}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        totalPendingIcon={icons.tickCircle}
        expandable
        showSerialNumber
        title={'Sales Order'}
        details={getDetails(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen}
        isBold
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={newOrdersData}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <NoNotificationFound urduTitle="نسوخ شدہ بینک دستاویزات کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
        }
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
