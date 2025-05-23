import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  Loading,
  NoNotificationFound,
} from '../../components';
import {icons} from '../../assets';

const NewOrdersView = ({newOrdersData,loading, getDetails, toggleAccordion, scrollViewRef, scrollToTop}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        totalPendingIcon={icons.tickCircle}
        expandable
        showSerialNumber
        title={'Sales Order'}
        details={getDetails(item)}
        index={index}
        description={`Sales Order ${item?.ORDERNO} at ${item?.WAREH} has been created on ${item?.ORDDATE1} of ${item?.QTY}`}
        read={item?.READDATE}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.ORDDATE1}
        isExpanded={item?.isOpen}
        isBold
      />
    );
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={scrollToTop} style={styles.upButton}>
        <Image source={icons.topArrow} style={styles.upIcon}/>
      </TouchableOpacity>
      <FlatList
        ref={scrollViewRef}
        data={newOrdersData}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.ROWID.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          loading ? Loading :
          <NoNotificationFound urduTitle="نسوخ شدہ بینک دستاویزات کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
        }
      />
    </View>
  );
};

export default NewOrdersView;
