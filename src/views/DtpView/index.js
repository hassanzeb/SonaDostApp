import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoData} from '../../components';
import { icons } from '../../assets';

const DtpView = ({data, getF1Details, toggleAccordion, loading, scrollViewRef, scrollToTop}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={item?.PROD ?? '--'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={scrollToTop} style={styles.upButton}>
                <Image source={icons.topArrow} style={styles.upIcon} />
              </TouchableOpacity>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
        ref={scrollViewRef}
      />
    </View>
  );
};

export default DtpView;
