import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  DetailsContainer,
  DMSansSemiBold,
  IconButton,
  Loading,
  NoData,
  NoteContainer,
} from '../../components';
import {icons} from '../../assets';

const InvoiceReportView = ({
  data,
  getF1Details,
  toggleAccordion,
  loading,
  onPressViewInvoiceReport,
  scrollViewRef, scrollToTop
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={item?.ROWID}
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

  const ListHeaderComponent = (
    <>
      <IconButton
        onPress={onPressViewInvoiceReport}
        buttonName={'View Invoice Report'}
        containerStyle={styles.iconButton}
        icon={icons.motion}
      />
      <View style={styles.row}>
        <DMSansSemiBold
        style={styles.totalOrdersCount}
        name={`Total Orders: ${data?.length}`}
      />
      <TouchableOpacity onPress={scrollToTop}>
        <Image source={icons.topArrow} style={styles.upIcon}/>
      </TouchableOpacity>
      </View>
      
    </>
  );
  return (
    <View style={styles.noteViewContainer}>
      <NoteContainer
        note={'نوٹ: پچھلے تین دن تک کی پلانٹ / رپورٹ انوائسز درج نہیں ہیں۔'}
      />
      <View style={styles.container}>
        <FlatList
          ref={scrollViewRef}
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
    </View>
  );
};

export default InvoiceReportView;
