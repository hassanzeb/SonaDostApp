import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {DetailsContainer, DMSansBold, Loading, NoData} from '../../components';

const AuthorityLettersView = ({
  data,
  scrollViewRef,
  scrollToTop,
  getF1Details,
  toggleAccordion,
  loading,
  onPressView,
  onPressDownload,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={index}
        expandable
        showSerialNumber
        title={`Sale Order: ${item?.SalesDocument} `}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        onPressView={onPressView}
        onPressDownload={onPressDownload}
        showDownloadAndViewIcons={item?.BillDoc}
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      {data?.length > 0 && (
        <View style={styles.row}>
          <DMSansBold style={styles.title} name={'Authority Letters'} />
          <TouchableOpacity onPress={scrollToTop}>
            <Image source={icons.topArrow} style={styles.upIcon} />
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        data={data}
        contentContainerStyle={styles.edgesRefactored}
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.AuthorityId}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
      />
    </View>
  );
};

export default AuthorityLettersView;
