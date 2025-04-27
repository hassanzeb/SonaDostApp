import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansSemiBold,
  IconButton,
  Loading,
  LottieLoader,
  NoData,
  NoteContainer,
} from '../../components';
import {icons} from '../../assets';

const OrderReportView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  onPressViewSaleOrderReport,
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
        isDelivered={item?.DELIVERED == 'Yes' ? true : false}
        showDownloadAndViewIcons
        onPressView={() => onPressViewAndDownload(item?.ORDERNO, 'view')}
        onPressDownload={() =>
          onPressViewAndDownload(item?.ORDERNO, 'download')
        }
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
      />
    );
  };

  const ListHeaderComponent = (
    <>
      <IconButton
        onPress={onPressViewSaleOrderReport}
        buttonName={'View Sales Order Report'}
        containerStyle={styles.iconButton}
        icon={icons.motion}
      />
      <DMSansSemiBold
        style={styles.totalOrdersCount}
        name={`Total Orders: ${data?.length}`}
      />
    </>
  );
  return (
    <View style={styles.noteViewContainer}>
      <NoteContainer note={'نیلے رنگ میں درج آرڈرز مکمل انوائس ہو چکے ہیں۔'} />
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
      </View>
      <LottieLoader show={pdfLoading} />
    </View>
  );
};

export default OrderReportView;
