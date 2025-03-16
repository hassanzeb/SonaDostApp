import React from 'react';
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansBold, InputField} from '../../components';
import {SuccessModal, TopUpRequestModal} from './component';

const TopUpRequestView = ({
  data,
  invoiceNumber,
  showTopUpReqModal = false,
  showTopUpSuccessModal = false,
  handleTopUpRequest,
  handleCloseModal,
  setterForApiData,
  apiData,
  loading,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SummaryContainer
        key={index}
        title={'Request ID'}
        subtitle={item?.requestId}
        status={'Pay Here'}
        copyIcon={icons.documentCopy}
        statusColor={item?.status === 'Paid' ? COLORS.darkGrey : COLORS.view}
        details={[
          {
            label: 'Payment Status',
            value: item?.status,
            icon: icons.quota,
            paymentIcon:
              item?.status === 'Paid' ? icons.tickCircle : icons?.pending,
          },
          {
            label: 'Amount',
            value: item?.amount,
            icon: icons.coins,
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <InputField
          setIcon={icons.searchIcon}
          placeholder="Search"
          containerStyle={styles.search}
        />
      </View>
      <DMSansBold style={styles.title} name={'Top Up Payments'} />
      <FlatList
        data={data}
        keyExtractor={item => item?.id}
        renderItem={renderItem}
      />
      <TopUpRequestModal
        setterForApiData={setterForApiData}
        show={showTopUpReqModal}
        handlePress={handleTopUpRequest}
        apiData={apiData}
        loading={loading}
        handleClose={() => handleCloseModal('topup')}
      />
      <SuccessModal
        show={showTopUpSuccessModal}
        invoiceNumber={invoiceNumber}
        handleClose={() => handleCloseModal('success')}
      />
    </View>
  );
};

export default TopUpRequestView;
