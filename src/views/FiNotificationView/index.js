import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import {icons} from '../../assets';
import {formatCurrency} from '../../utils';
import moment from 'moment';

const FiNotificationView = ({
  data,
  getF1Details,
  toggleAccordion,
  scrollViewRef,
  scrollToTop,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'FI Notification'}
        details={getF1Details(item)}
        index={index}
        description={`FI #${item.FINO} from ${item.BANK} (${
          item.FIINST_TYPE
        }) ${formatCurrency(item.DOC_AMT)} issued on ${moment(
          item.EX_DOC_DATE,
          'DDMMYYYY',
        ).format('DD-MM-YYYY')}.`}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      {data?.length > 0 && (
        <TouchableOpacity onPress={scrollToTop} style={styles.upButton}>
          <Image source={icons.topArrow} style={styles.upIcon} />
        </TouchableOpacity>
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
            <NoNotificationFound urduTitle="ایف آئی دستاویزات کے بارے میں فی الحال کوئی اطلاع موجود نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default FiNotificationView;
