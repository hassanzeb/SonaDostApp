import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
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
  onPressView,
  pdfLoading,
  onPressViewAndDownload,
  scrollToTop,
  scrollViewRef,
  scrollToEnd,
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

  return (
    <View style={styles.noteViewContainer}>
      <NoteContainer note={'نیلے رنگ میں درج آرڈرز مکمل انوائس ہو چکے ہیں۔'} />
      <View style={styles.container}>
        {data?.length > 0 && (
          <>
            <IconButton
              onPress={onPressView}
              buttonName={'View Sales Order Report'}
              containerStyle={styles.iconButton}
              icon={icons.motion}
            />
            <View style={styles.row}>
              <DMSansSemiBold
                style={styles.totalOrdersCount}
                name={`Total Orders: ${data?.length}`}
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
          </>
        )}
        <FlatList
          data={data}
          ref={scrollViewRef}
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
