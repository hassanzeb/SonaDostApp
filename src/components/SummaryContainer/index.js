import React from 'react';
import {View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {DMSansBold, DMSansMedium, DMSansSemiBold} from '../../components';
import {COLORS} from '../../theme/colors';
import {vw, vh} from '../../theme/dimenstion';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';

const SummaryContainer = ({
  title,
  requestId,
  subtitle,
  details,
  status,
  statusColor,
  product,
  balanceQuota,
  remarks,
  handlePress,
  disabled = false,
  copyIcon,
  onPressRemarks,
}) => {
  return (
    <LinearGradient
      colors={[COLORS.summaryTopGradient, COLORS.white]}
      style={styles.container}>
      <View style={styles.header}>
        <View style={styles.leftSection}>
          <Image source={icons.dealer} style={styles.dealericon} />
          {title && (
            <View style={styles.titleContainer}>
              <DMSansMedium style={styles.title} name={title} />
              <View style={styles.leftSection}>
                <DMSansMedium style={styles.subtitle} name={subtitle} />
                <Image source={copyIcon} style={styles.remarkIcon} />
              </View>
            </View>
          )}
          {requestId && (
            <View style={styles.requestRow}>
              <View style={styles.reqContainer}>
                <DMSansBold style={styles.subtitle} name={'Request ID: '} />
                <DMSansBold style={styles.subtitle} name={requestId} />
              </View>
              <View style={styles.reqContainer}>
                <DMSansBold style={styles.subtitle} name={'Dealer: '} />
                <DMSansBold style={styles.subtitle} name={subtitle} />
              </View>
            </View>
          )}
        </View>
        {status && (
          <TouchableOpacity
            style={[styles.statusBadge, {backgroundColor: statusColor}]}
            onPress={handlePress}
            disabled={disabled}>
            <DMSansMedium style={styles.statusText} name={status} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.detailsContainer}>
        {details?.map((item, index) => (
          <View
            key={index}
            style={[
              styles.detailRow,
              index % 2 !== 0 && {justifyContent: 'flex-end'},
            ]}>
            {item.icon && <Image source={item.icon} style={styles.icon} />}
            {item.paymentIcon && (
              <Image source={item?.paymentIcon} style={styles.paymentIcon} />
            )}

            <View style={styles.row}>
              <DMSansMedium style={styles.label} name={item.label} />
              <DMSansSemiBold style={styles.label} name={item.value} />
            </View>
          </View>
        ))}
        {product && (
          <View style={styles.productRow}>
            <View style={styles.productColumn}>
              <DMSansSemiBold style={styles.label} name="Product: " />
              <DMSansMedium style={styles.label} name={product} />
            </View>
            {remarks ? (
              <TouchableOpacity
                style={styles.remarksColumn}
                onPress={onPressRemarks}>
                <Image source={icons.remarks} style={styles.remarkIcon} />
                <DMSansSemiBold
                  style={[styles.label, styles.remakrsColor]}
                  name="View Remarks"
                />
              </TouchableOpacity>
            ) : (
              <View style={styles.productColumn}>
                <DMSansSemiBold style={styles.label} name="Balance Quota: " />
                <DMSansMedium style={styles.label} name={balanceQuota} />
              </View>
            )}
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

export default SummaryContainer;

const styles = StyleSheet.create({
  container: {
    width: '96%',
    borderRadius: vw * 3,
    padding: vw * 2,
    paddingVertical: vh * 2,
    marginVertical: vh * 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: vh,
    borderBottomWidth: 1,
    borderColor: COLORS.borderColor,
    justifyContent: 'space-between',
  },
  leftSection: {
    flexDirection: 'row',
    flex: 1,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  reqContainer: {
    flex: 1,
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  title: {
    fontSize: vw * 4.5,
  },
  subtitle: {
    fontSize: vw * 3.3,
  },
  statusBadge: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 0.5,
    borderRadius: 50,
  },
  statusText: {
    fontSize: vw * 3.5,
    color: COLORS.white,
  },
  detailsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: vw,
  },
  detailRow: {
    width: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: vw * 3,
    marginVertical: vh * 0.5,
  },
  row: {
    alignItems: 'flex-start',
  },
  requestRow: {
    alignItems: 'flex-start',
    marginRight: vh * 2,
  },
  dealericon: {
    width: vh * 5,
    height: vh * 5,
    objectFit: 'contain',
  },
  icon: {
    width: vw * 6,
    height: vw * 6,
    marginRight: vw * 3,
  },
  label: {
    fontSize: vw * 3.5,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: vh,
    borderTopWidth: 1,
    borderColor: COLORS.borderColor,
  },
  productColumn: {
    width: '50%',
    flexDirection: 'row',
  },
  remarksColumn: {
    flexDirection: 'row',
    backgroundColor: COLORS.remarks,
    width: '40%',
    justifyContent: 'flex-end',
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 0.5,
    borderRadius: 50,
    marginLeft: vh * 4,
  },
  remarkIcon: {
    width: vw * 4,
    height: vw * 4,
    marginHorizontal: vw,
    tintColor: COLORS.white,
  },
  remakrsColor: {
    color: COLORS.white,
  },
  paymentIcon: {
    top: vh,
    height: vh * 1.6,
    width: vw * 6,
    resizeMode: 'contain',
  },
});
