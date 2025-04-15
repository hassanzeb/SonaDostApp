import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansBold, Loading, NoData, SingleRequestView} from '../../components';
import {SuccessModal, TopUpRequestModal} from './component';
import {formatCurrency} from '../../utils';
import {COLORS} from '../../theme/colors';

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
  balances,
}) => {
  const renderItem = ({item}) => {
    return (
      <SingleRequestView
        titleStyle={styles.titleStyle}
        iconInCircleView={icons.dealer}
        topSideButtonStyle={styles.topSideButton}
        topSideButtonName={'Pay Here'}
        smallCirlceIcon={
          item?.Status === '02' ? icons.pending : icons.stepperTick
        }
        circleColor={item?.Status === '02' ? COLORS.yellow : COLORS.approved}
        titleValue={item?.Reqid}
        title={'Request Id'}
        leftIcon={icons.productQty}
        leftTitle={'Payment Status'}
        leftTitleValue={item?.Status === '02' ? 'Unpaid' : 'Paid'}
        rightIcon={icons.coins}
        rightTitle={'Amount'}
        removeLastRow={true}
        rightTitleValue={
          item?.Amount ? formatCurrency(item?.Amount) : item?.Amount
        }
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
        balances={balances}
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
