import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  Button,
  DetailsContainer,
  DMSansBold,
  Loading,
  IconButton,
  NoNotificationFound,
} from '../../components';
import { icons } from '../../assets';

const OrderLast30DaysView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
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
          icon={icons.motion}
            buttonName={'View last 30 days orders report'}
            containerStyle={styles.button}
          />
          <DMSansBold
            style={styles.totalOrdersCount}
            name={`Total Orders:${data?.length}`}
          />
        </>
      )}
      <FlatList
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
