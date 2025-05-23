import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansBold,
  Loading,
  IconButton,
  NoNotificationFound,
} from '../../components';
import {icons} from '../../assets';

const OrderLast30DaysView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  onPressLast30DaysOrderReport,
  scrollViewRef,
  scrollToTop,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Order Report'}
        details={getF1Details(item)}
        index={index}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.container}>
      {data?.length > 0 && (
        <>
          <IconButton
            onPress={onPressLast30DaysOrderReport}
            icon={icons.motion}
            buttonName={'View last 30 days orders report'}
            containerStyle={styles.button}
          />
          <View style={styles.row}>
            <DMSansBold
              style={styles.totalOrdersCount}
              name={`Total Orders:${data?.length}`}
            />
            <TouchableOpacity onPress={scrollToTop}>
              <Image source={icons.topArrow} style={styles.upIcon} />
            </TouchableOpacity>
          </View>
        </>
      )}
      <FlatList
        ref={scrollViewRef}
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="نسوخ شدہ بینک دستاویزات کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default OrderLast30DaysView;
