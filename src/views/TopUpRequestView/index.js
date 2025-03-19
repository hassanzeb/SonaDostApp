import React from 'react';
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansBold, Loading, NoData} from '../../components';
import {SuccessModal, TopUpRequestModal} from './component';

const TopUpRequestView = ({
  data,
  showTopUpReqModal = false,
  showTopUpSuccessModal = false,
  handleTopUpRequest,
  handleCloseModal,
  setterForApiData,
  apiData,
  loading,
  topupLoading,
  billId,
}) => {
  const renderItem = ({item}) => {
    return (
      <SummaryContainer
        key={item?.Reqid}
        title={'Request ID'}
        subtitle={item?.Reqid}
        status={'Pay Here'}
        copyIcon={icons.documentCopy}
        statusColor={item?.status === 'Paid' ? COLORS.darkGrey : COLORS.view}
        details={[
          {
            label: 'Payment Status',
            value: item?.Status == '02' ? 'Unpaid' : 'Paid',
            icon: icons.quota,
            paymentIcon:
              item?.status === 'Paid' ? icons.tickCircle : icons?.pending,
          },
          {
            label: 'Amount',
            value: item?.Amount,
            icon: icons.coins,
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.container}>
      {data?.length > 0 && (
        <DMSansBold style={styles.title} name={'Top Up Payments'} />
      )}
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.Reqid}
        renderItem={renderItem}
        ListFooterComponent={topupLoading && Loading}
        ListEmptyComponent={!topupLoading && NoData}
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
        billId={billId}
        handleClose={() => handleCloseModal('success')}
      />
    </View>
  );
};

export default TopUpRequestView;
