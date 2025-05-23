import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  IconButton,
  NoNotificationFound,
} from '../../components';
import {icons} from '../../assets';

const FiNotificationView = ({data, getF1Details, toggleAccordion, scrollViewRef, scrollToTop}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        totalPendingIcon={icons.tickCircle}
        expandable isBold
        showSerialNumber
        title={'FI'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen}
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
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <NoNotificationFound urduTitle="نسوخ شدہ بینک دستاویزات کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
        }
      />
    </View>
  );
};

export default FiNotificationView;
