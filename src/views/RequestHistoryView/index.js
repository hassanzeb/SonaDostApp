import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import {
  DetailsContainer,
  DMSansSemiBold,
  InputField,
  Loading,
  LottieLoader,
  NoData,
} from '../../components';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';

const RequestHistoryView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  pdfLoading,
  onPressViewAndDownload,
  onSelectDate,
  selectedDate,
  setSearch,
  search,
  filterData,
  scrollViewRef,
  scrollToTop,
  scrollToEnd,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={item?.ROWID}
        expandable
        showSerialNumber
        title={'Order Request Journey'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        showDownloadAndViewIcons
        onPressView={() => onPressViewAndDownload(item?.SO, 'view')}
        onPressDownload={() => onPressViewAndDownload(item?.SO, 'download')}
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <DatePicker
          value={selectedDate?.fromDateLabel}
          onSelectValue={date => onSelectDate('fromDate', date)}
          placeholder={'Start Date'}
          containerStyle={styles.datePicker}
          minimumDate={new Date(new Date().setMonth(new Date().getMonth() - 3))}
          maximumDate={new Date()}
        />
        <DatePicker
          value={selectedDate?.toDateLabel}
          onSelectValue={date => onSelectDate('toDate', date)}
          placeholder={'End Date'}
          containerStyle={styles.datePicker}
          maximumDate={new Date()}
          minimumDate={new Date(new Date().setMonth(new Date().getMonth() - 3))}
        />
      </View>
      <InputField
        onChangeText={setSearch}
        value={search}
        setIcon={icons.searchIcon}
        placeholder="Search"
        containerStyle={styles.search}
      />
      {data?.length > 0 && (
        <View style={styles.row}>
          <DMSansSemiBold
            style={styles.totalOrdersCount}
            name={`Total Orders: ${search ? filterData?.length : data?.length}`}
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
      )}
      <FlatList
        ref={scrollViewRef}
        data={search ? filterData : data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.SO?.toString()}
        renderItem={renderItem}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
      />
      <LottieLoader show={pdfLoading} />
    </View>
  );
};

export default RequestHistoryView;
