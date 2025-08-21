import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {
  DetailsContainer,
  DMSansBold,
  InputField,
  Loading,
  LottieLoader,
  NoData,
  NotoNastaliqSemiBold,
} from '../../components';

const AuthorityLettersView = ({
  data,
  scrollViewRef,
  scrollToTop,
  getF1Details,
  toggleAccordion,
  loading,
  setSearch,
  search,
  filterData,
  onPressViewAndDownload,
  pdfLoading,
  scrollToEnd,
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
        onPressView={() => onPressViewAndDownload(item?.AuthorityId, 'view')}
        onPressDownload={() =>
          onPressViewAndDownload(item?.AuthorityId, 'download')
        }
        showDownloadAndViewIcons={item?.CancellationFlag === 'X' ? false : true}
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      <InputField
        onChangeText={setSearch}
        value={search}
        setIcon={icons.searchIcon}
        placeholder="Search"
        containerStyle={styles.search}
      />
      {data?.length > 0 && (
        <View style={styles.row}>
          <View style={styles.simpleRow}>
            <DMSansBold style={styles.title} name={'Authority Letters'} />
            <NotoNastaliqSemiBold
              style={styles.urduTitle}
              name={'اختیاری خطوط'}
            />
          </View>
          <View style={styles.topBottomRow}>
            <TouchableOpacity onPress={scrollToTop}>
              <Image source={icons.topArrow} style={styles.upIcon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={scrollToEnd}>
              <Image source={icons.bottomArrow} style={styles.upIcon} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={search ? filterData : data}
        contentContainerStyle={styles.edgesRefactored}
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.AuthorityId}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
      />
      <LottieLoader show={pdfLoading} />
    </View>
  );
};

export default AuthorityLettersView;
