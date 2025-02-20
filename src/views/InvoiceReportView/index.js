import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {
  IconButton,
  DetailsContainer,
  DMSansBold,
  Loading,
  NoteContainer,
} from '../../components';
import {icons} from '../../assets';
const InvoiceReportView = ({
  data,
  loading,
  getF1Details,
  toggleAccordion,
  onPressViewInvoiceReport,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        key={index}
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

  return (
    <>
      {data && (
        <NoteContainer
          note={'نوٹ: پچھلے تین دن تک کی پلانٹ / رپورٹ انوائسز درج نہیں ہیں۔'}
        />
      )}

      <View style={styles.container}>
        {data && (
          <>
            <IconButton
              icon={icons.motion}
              buttonName="View Invoice Report"
              containerStyle={styles.iconButtonContainer}
            />

            <DMSansBold
              style={styles.totalCount}
              name={`TOTAL ORDERS ${data?.length}`}
            />
          </>
        )}

        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item?.id?.toString()}
          renderItem={renderItem}
          ListFooterComponent={loading && Loading}
        />
      </View>
    </>
  );
};

export default InvoiceReportView;
