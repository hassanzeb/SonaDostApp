import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  NoNotificationFound,
} from '../../components';
import {icons} from '../../assets';

const OtherNotificationsView = ({data, getF1Details, toggleAccordion}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        totalPendingIcon={icons.tickCircle}
        expandable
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
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <NoNotificationFound urduTitle="فی الحال کوئی دیگر اطلاعات نہیں ہیں۔" />
        }
      />
    </View>
  );
};

export default OtherNotificationsView;
