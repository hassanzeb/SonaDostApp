import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansSemiBold,
  Loading,
  NoData,
} from '../../components';
import {icons} from '../../assets';

const DtpView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  scrollViewRef,
  scrollToTop,
  scrollToEnd,
}) => {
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
      <View style={styles.simpleRow}>
        <DMSansSemiBold
          style={styles.totalOrdersCount}
          name={`Total Count: ${data?.length}`}
        />
        <View style={styles.topBottomRow}>
          <TouchableOpacity onPress={scrollToTop}>
            <Image source={icons.topArrow} style={styles.upIcon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={scrollToEnd}>
            <Image source={icons.bottomArrow} style={styles.upIcon} />
          </TouchableOpacity>
        </View>
      </View>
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
