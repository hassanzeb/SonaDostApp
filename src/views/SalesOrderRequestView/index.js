import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {
  DMSansBold,
  DMSansSemiBold,
  InputField,
  Loading,
  NoData,
  SingleRequestView,
} from '../../components';
import {RemarksModal} from './component';
import LinearGradient from 'react-native-linear-gradient';
import {formatCurrency} from '../../utils';
import moment from 'moment';

const SalesOrderRequestView = ({
  onSelectTab,
  selectedStatus,
  onPressOrderNow,
  onPressRemarks,
  remarksDetails,
  handleCloseModal,
  showRemarksModal,
  data,
  loading,
  tabs,
  search,
  setSearch,
  filterData,
  scrollToTop,
  scrollToEnd,
  scrollViewRef,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleRequestView
        key={index}
        leftTitleValue={
          item?.Status === '01'
            ? 'Pending'
            : item?.Status === '02'
            ? 'Approved'
            : item?.Status === '03'
            ? 'Rejected'
            : 'Expired'
        }
        onPressButton={() => onPressOrderNow(item)}
        smallCirlceIcon={
          item?.Status === '01'
            ? icons.pending
            : item?.Status === '02'
            ? icons.stepperTick
            : item?.Status === '03'
            ? icons.cross
            : icons.expire
        }
        smallCircleIconStyle={item?.Status === '05' && styles.smallCircleIcon}
        onPressLastRowRightButton={() => onPressRemarks(item)}
        rightIcon={icons.amount}
        circleColor={
          item?.Status === '01'
            ? COLORS.yellow
            : item?.Status === '02'
            ? COLORS.approved
            : COLORS.rejected
        }
        disableTopRightButton={item?.Status === '02' ? false : true}
        showLastRightButton={item?.Remarks ? true : false}
        rightTitle={'Amount'}
        rightTitleValue={formatCurrency(
          item?.NewPrice ? item?.NewPrice : item?.Price,
        )}
        topSideButtonName={'Order Now'}
        title={'Request ID'}
        leftTitle={'Request Status'}
        leftIcon={icons.orderStatus}
        titleValue={item?.ReqId}
        lastRowLeftTitle={'Product:'}
        lastRowRightTitleValue={'View Remarks'}
        lastRowLeftTitleValue={item?.ProductDesc}
        lastRowRightIcon={icons.remarks}
        lastRowRightIconStyle={styles.tintColor}
        lastRowLeftTitleStyle={styles.lastRow}
        date={
          item?.Createon ? moment(item?.Createon).format('DD/MM/YYYY') : '--'
        }
        iconInCircleView={
          item?.PaymentMode === '01'
            ? icons.cashCircleIcon
            : item?.PaymentMode === '02'
            ? icons.creditCircleIcon
            : icons.dcfCircleIcon
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <InputField
          onChangeText={setSearch}
          value={search}
          setIcon={icons.searchIcon}
          placeholder="Search"
          containerStyle={styles.search}
        />
        {!loading && data?.length > 0 && (
          <View style={styles.row}>
            <DMSansBold
              style={styles.totalCount}
              name={`Total Count : ${
                search ? filterData?.length : data?.length
              }`}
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
        )}
      </View>
      <View style={styles.buttonContainer}>
        {!search &&
          tabs?.map(status => (
            <TouchableOpacity
              style={styles.statusButton}
              key={status}
              onPress={() => onSelectTab(status)}>
              {selectedStatus === status ? (
                <LinearGradient
                  style={styles.gradientButton}
                  colors={COLORS.gradientButton}>
                  <DMSansSemiBold style={styles.activeText} name={status} />
                </LinearGradient>
              ) : (
                <View style={styles.button}>
                  <DMSansSemiBold style={styles.buttonText} name={status} />
                </View>
              )}
            </TouchableOpacity>
          ))}
      </View>
      <FlatList
        ref={scrollViewRef}
        key="saleOrderRequestList"
        data={search ? filterData : data}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.refractoredList}
        ListFooterComponent={loading && Loading}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={!loading && NoData}
      />
      <RemarksModal
        show={showRemarksModal}
        data={remarksDetails}
        handleClose={handleCloseModal}
      />
    </View>
  );
};

export default SalesOrderRequestView;
