import React from 'react';
import {View, FlatList} from 'react-native';
import {
  DetailsContainer,
  DMSansSemiBold,
  Loading,
  LottieLoader,
  NoData,
} from '../../components';
import styles from './styles';
import DatePicker from '../../components/DatePicker';

const RequestHistoryView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  pdfLoading,
  onPressViewAndDownload,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={item?.ROWID}
        expandable
        showSerialNumber
        title={'Order Report'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        showDownloadAndViewIcons
        onPressView={() => onPressViewAndDownload(item?.ORDERNO, 'view')}
        onPressDownload={() =>
          onPressViewAndDownload(item?.ORDERNO, 'download')
        }
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };

  const ListHeaderComponent = (
    <>
      <View style={styles.row}>
        <DatePicker
          placeholder={'Start Date'}
          containerStyle={styles.datePicker}
        />
        <DatePicker
          placeholder={'End Date'}
          containerStyle={styles.datePicker}
        />
      </View>
      <DMSansSemiBold
        style={styles.totalOrdersCount}
        name={`Total Orders: ${data?.length}`}
      />
    </>
  );
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        ListHeaderComponent={data?.length > 0 && ListHeaderComponent}
        contentContainerStyle={styles.paddingBottom}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.ROWID?.toString()}
        renderItem={renderItem}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
      />
      <LottieLoader show={pdfLoading} />
    </View>
  );
};

export default RequestHistoryView;
