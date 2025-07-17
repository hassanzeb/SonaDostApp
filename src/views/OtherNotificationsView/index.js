import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import moment from 'moment';

const OtherNotificationsView = ({
  data,
  getDetails,
  toggleAccordion,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Other Notification'}
        details={getDetails(item)}
        index={index}
        description={`${item?.NOTTITLE}: ${item?.NOTDESC} (From ${moment(
          item.NOTDATE,
          'DDMMYYYY',
        ).format('DD-MM-YYYY')} to ${moment(item.NOTEND, 'DDMMYYYY').format(
          'DD-MM-YYYY',
        )}).`}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="فی الحال کوئی دیگر اطلاعات نہیں ہیں۔" />
          )
        }
      />
    </View>
  );
};

export default OtherNotificationsView;
