import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DetailsContainer, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';

const OrderDetailView = ({orderDetails, toggleAccordion, expandedOrder}) => {
  let details = [
    {label: 'Order Type:', value: orderDetails?.orderType},
    {label: 'Product:', value: orderDetails?.product?.productName},
    {label: 'Quantity (BAG):', value: orderDetails?.quantity},
    {
      label: 'Price (BAG):',
      value: orderDetails.product?.price,
    },
    {label: 'Location:', value: orderDetails?.location},
    {label: 'Delivery Type:', value: orderDetails?.deliveryType},
    {
      label: 'Grand Total:',
      value: orderDetails?.grandTotal ?? '---',
      isBold: true,
    },
  ];
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Order Details" />
      <TouchableOpacity
        onPress={() => toggleAccordion(!expandedOrder)}
        style={styles.accordion}>
        <View
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
          ]}>
          <DMSansSemiBold style={styles.title} name="Order List" />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </View>
        {expandedOrder && <DetailsContainer details={details} />}
      </TouchableOpacity>
    </View>
  );
};

export default OrderDetailView;

const styles = StyleSheet.create({
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
  accordion: {
    backgroundColor: COLORS.white,
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
    borderColor: COLORS.black + 22,
    borderWidth: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandedAccordion: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.black + 22,
  },
  title: {
    fontSize: vw * 4.5,
  },
  accordionIcon: {
    width: vw * 5,
    height: vh * 3,
  },
});
