import React from 'react';
import {View, FlatList, TouchableOpacity} from 'react-native';
import styles from './styles';
import {
  Button,
  IconButton,
  DetailsContainer,
  DMSansBold,
  DMSansSemiBold,
  Loading,
  NoNotificationFound,
} from '../../components';

import {Text} from 'react-native-gesture-handler';
import {icons} from '../../assets';
import { Image } from 'react-native';


const InvoiceReportView = ({data, loading, getF1Details, toggleAccordion}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={'Invoice Report'}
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
    <View style={styles.container}>
      {data && (
        <>

        <IconButton icon={icons.motion} buttonName="View Invoice Report" containerStyle={styles.iconButtonContainer} />

      
          <DMSansBold
            style={styles.totalCount}
            name={`TOTAL ORDERS ${data?.length}`}
          />
        </>
      )}

      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.id?.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
      />
    </View>
  );
};

export default InvoiceReportView;
