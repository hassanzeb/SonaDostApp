import React from 'react';
import {View, FlatList} from 'react-native';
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
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={item?.ROWID}
        expandable
        showSerialNumber
        title={'SO Request Journey'}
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

  const ListHeaderComponent = (
    <>
      <View style={styles.row}>
        <DatePicker
          value={selectedDate?.fromDateLabel}
          onSelectValue={date => onSelectDate('fromDate', date)}
          placeholder={'Start Date'}
          containerStyle={styles.datePicker}
        />
        <DatePicker
          value={selectedDate?.toDateLabel}
          onSelectValue={date => onSelectDate('toDate', date)}
          placeholder={'End Date'}
          containerStyle={styles.datePicker}
        />
      </View>
      <InputField
        onChangeText={setSearch}
        value={search}
        setIcon={icons.searchIcon}
        placeholder="Search"
        containerStyle={styles.search}
      />
      <DMSansSemiBold
        style={styles.totalOrdersCount}
        name={`Total Orders: ${search ? filterData?.length : data?.length}`}
      />
    </>
  );
  return (
    <View style={styles.container}>
      <FlatList
        data={search ? filterData : data}
        ListHeaderComponent={ListHeaderComponent}
        contentContainerStyle={styles.paddingBottom}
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
