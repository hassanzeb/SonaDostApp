import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import {icons} from '../../assets';
import {cleanNumber} from '../../utils';

const NewOrdersView = ({
  newOrdersData,
  loading,
  getDetails,
  toggleAccordion,
  scrollViewRef,
  scrollToTop,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Sales Order'}
        details={getDetails(item)}
        index={index}
        description={`Sales Order #${item?.ORDERNO} for ${
          item?.PROD
        } was created on ${item?.ORDDATE1}, with a quantity of ${
          item?.QTY ? cleanNumber(item?.QTY) : 0
        } bags.`}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.container}>
      {newOrdersData?.length > 0 && (
        <TouchableOpacity onPress={scrollToTop} style={styles.upButton}>
          <Image source={icons.topArrow} style={styles.upIcon} />
        </TouchableOpacity>
      )}
      <FlatList
        ref={scrollViewRef}
        data={newOrdersData}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.ROWID.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="فی الحال کسی نئے آرڈر کے بارے میں کوئی اطلاع موجود نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default NewOrdersView;
