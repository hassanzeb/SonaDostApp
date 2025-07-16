import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoNotificationFound} from '../../components';
import {formatCurrency} from '../../utils';

const FICancellationsView = ({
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
        title={'Cancelled FI'}
        details={getF1Details(item)}
        index={index}
        description={`FI #${item.FINO} (Type: ${item.FIINST_TYPE}) from ${
          item.BANK
        }, amounting to Rs. ${formatCurrency(item.DOC_AMT)}, was cancelled.`}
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
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={
          !loading && (
            <NoNotificationFound urduTitle="منسوخ شدہ بینک دستاویزات کے بارے میں فی الحال کوئی اطلاع نہیں ہے۔" />
          )
        }
      />
    </View>
  );
};

export default FICancellationsView;
