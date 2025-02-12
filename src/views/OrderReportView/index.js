import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansBold,
  IconButton,
  NoNotificationFound,
  NoteContainer,
} from '../../components';

const OrderReportView = ({data, getF1Details, toggleAccordion}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Order Report'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.noteViewContainer}>
      <NoteContainer note={'نیلے رنگ میں درج آرڈرز مکمل انوائس ہو چکے ہیں۔'} />
      <View style={styles.container}>
        <FlatList
          data={data}
          contentContainerStyle={styles.paddingBottom}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      </View>
    </View>
  );
};

export default OrderReportView;
