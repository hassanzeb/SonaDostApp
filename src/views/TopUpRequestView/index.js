import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {
  DMSansBold,
  Loading,
  NoData,
  NotoNastaliqSemiBold,
  SingleRequestView,
} from '../../components';
import {SuccessModal, TopUpRequestModal} from './component';
import {formatCurrency} from '../../utils';
import {COLORS} from '../../theme/colors';
import moment from 'moment';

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
  copyToClipboard,
  scrollViewRef,
  scrollToTop,
  scrollToEnd,
}) => {
  const renderItem = ({item}) => {
    return (
      <SingleRequestView
        titleStyle={styles.titleStyle}
        iconInCircleView={icons.dealer}
        smallCirlceIcon={
          item?.Status === '02' ? icons.pending : icons.stepperTick
        }
        date={
          item?.Createdon ? moment(item?.Createdon).format('DD/MM/YYYY') : '--'
        }
        topSideButtonName={item?.Status === '02' ? 'Copy ID' : ''}
        onPressButton={() => copyToClipboard(item?.Reqid)}
        circleColor={item?.Status === '02' ? COLORS.yellow : COLORS.approved}
        titleValue={item?.Reqid}
        title={'Request ID'}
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
        <View style={styles.row}>
          <View style={styles.simpleRow}>
            <DMSansBold style={styles.title} name={'Top Up Payments'} />
            <NotoNastaliqSemiBold
              style={styles.urduTitle}
              name="ٹاپ اپ کی ادائیگی"
            />
          </View>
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
        data={data}
        ref={scrollViewRef}
        contentContainerStyle={styles.refractorList}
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
        copyToClipboard={copyToClipboard}
        handleClose={() => handleCloseModal('success')}
      />
    </View>
  );
};

export default TopUpRequestView;
