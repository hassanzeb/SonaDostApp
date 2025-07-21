import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {
  ConfimrationModal,
  DMSansBold,
  InputField,
  Loading,
  LottieLoader,
  NoData,
  SingleRequestView,
  SuccessModal,
} from '../../components';
import {COLORS} from '../../theme/colors';
import {cleanNumber, formatCurrency} from '../../utils';
import moment from 'moment';

const OrderRequestsView = ({
  data,
  loading,
  status,
  onPressView,
  setSearch,
  search,
  filterData,
  showConfirmationModal,
  selectedItem,
  type,
  onPressApproveReject,
  onPressNo,
  onPressYes,
  approveRejectLoading,
  onCloseSuccessModal,
  message,
  showSuccessModal,
  scrollToTop,
  scrollToEnd,
  scrollViewRef,
}) => {
  const renderItem = ({item, index}) => (
    <SingleRequestView
      key={index}
      date={item?.Createon ? moment(item?.Createon).format('DD/MM/YYYY') : '--'}
      topButtonTextColor={COLORS.white}
      iconInCircleView={
        item?.PaymentMode === '01'
          ? icons.cashCircleIcon
          : item?.PaymentMode === '02'
          ? icons.creditCircleIcon
          : icons.dcfCircleIcon
      }
      titleStyle={styles.titleStyle}
      title={`Request ID: ${item?.ReqId}`}
      titleValue={`${item?.CustomerDesc} (${item?.Customer})`}
      leftIcon={icons.productQty}
      topSideButtonName={'View'}
      topButtonIcon={
        status === '02'
          ? icons.stepperTick
          : status === '03'
          ? icons.close
          : status === '05'
          ? icons.expire
          : null
      }
      onPressButton={() => onPressView(item)}
      topButtonIconTintColor={COLORS.white}
      leftTitle={'Product Quantity'}
      leftTitleValue={`${cleanNumber(item?.Quantity)} Bags`}
      rightIcon={icons.coins}
      rightTitle={'Amount'}
      rightTitleValue={item?.Price ? formatCurrency(item?.Price) : '--'}
      lastRowLeftTitle={`Product: ${item?.ProductDesc}`}
      lastLeftTitleStyle={styles.bold}
      topButtonColor={
        status === '02'
          ? COLORS.approvedButtonGradient
          : status === '03' || status === '05'
          ? COLORS.rejectedButtonGradient
          : null
      }
      onPressApproveReject={_type => onPressApproveReject(item, _type)}
      showApproveRejectButtons={status === '01'}
    />
  );

  return (
    <View style={styles.container}>
      <InputField
        onChangeText={setSearch}
        value={search}
        setIcon={icons.searchIcon}
        placeholder="Search"
        containerStyle={styles.search}
      />
      {data?.length > 0 && (
        <View style={styles.topBottomRow}>
          <View>
            <DMSansBold
              style={styles.count}
              name={`Total Count: ${data?.length}`}
            />
          </View>
          <View style={styles.simpleRow}>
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
        ref={scrollViewRef}
        data={search ? filterData : data}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.ReqId}
        renderItem={renderItem}
      />
      <ConfimrationModal
        onPressYes={onPressYes}
        onPressNo={onPressNo}
        message={`Are you sure you want to ${type} Request ID ${selectedItem?.ReqId}?`}
        show={showConfirmationModal}
      />
      <LottieLoader show={approveRejectLoading} />
      <SuccessModal
        handleClose={onCloseSuccessModal}
        message={message}
        show={showSuccessModal}
      />
    </View>
  );
};

export default OrderRequestsView;
