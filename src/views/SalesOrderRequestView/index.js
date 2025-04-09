import React from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansSemiBold, InputField, Loading, NoData} from '../../components';
import {RemarksModal} from './component';
import LinearGradient from 'react-native-linear-gradient';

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
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SummaryContainer
        key={index}
        title={'Request ID'}
        subtitle={item?.ReqId}
        product={item?.ProductDesc}
        status={'Order Now'}
        disabled={item?.Status !== '02'}
        statusColor={item?.Status === '02' ? 'gradient' : COLORS.darkGrey}
        handlePress={() => onPressOrderNow(item)}
        details={[
          {
            label: 'Order Status',
            value:
              item?.Status === '01'
                ? 'Pending'
                : item?.Status === '02'
                ? 'Approved'
                : 'Rejected',
            icon: icons.order,
            paymentIcon:
              item?.Status === '02'
                ? icons.tickCircle
                : item?.Status === '01'
                ? icons?.pending
                : icons?.rejected,
          },
          {
            label: 'Amount',
            value: item?.Price,
            icon: icons.coins,
          },
        ]}
        onPressRemarks={() => onPressRemarks(index)}
        remarks={item?.Remarks}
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
      <View style={styles.buttonContainer}>
        {tabs?.map(status => (
          <TouchableOpacity key={status} onPress={() => onSelectTab(status)}>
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
        key="saleOrderRequestList"
        data={data}
        showsVerticalScrollIndicator={false}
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
