import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import {icons} from '../../assets';
import {cleanNumber} from '../../utils';

const InvoiceNotificationView = ({
  data,
  getInvoiceDetails,
  toggleAccordion,
  loading,
  scrollViewRef,
  scrollToTop,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        showSerialNumber
        title={'Invoice'}
        details={getInvoiceDetails(item)}
        index={index}
        description={`An invoice (#${item?.INVNO}) for ${
          item?.QTY ? cleanNumber(item?.QTY) : 0
        } bags of ${item?.PROD} was created on ${item?.BILLDATE} at ${
          item?.NAME
        } (${item?.WAREH}).`}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen}
        expandable
      />
    );
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={scrollToTop} style={styles.upButton}>
        <Image source={icons.topArrow} style={styles.upIcon} />
      </TouchableOpacity>
      <FlatList
        ref={scrollViewRef}
        data={data}
        keyExtractor={item => item.ROWID.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="انوائس کے بارے میں فی الحال کوئی اطلاع موجود نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default InvoiceNotificationView;
