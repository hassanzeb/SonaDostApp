import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DetailsContainer, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';

const OrderDetailView = ({orderDetails, toggleAccordion, expandedOrder}) => {
  let details = [
    {label: 'Order Type:', value: orderDetails[1.1]?.orderType ?? '--'},
    {label: 'Product:', value: orderDetails[2.1]?.product?.productName ?? '--'},
    {label: 'Quantity (BAG):', value: orderDetails[2.2]?.quantity ?? '--'},
    {
      label: 'Price (BAG):',
      value: orderDetails[2.1].product?.price
        ? `MPR: Rs ${orderDetails[2.1].product?.price}`
        : '--',
    },
    {label: 'Location:', value: orderDetails[3.1]?.location},
    {
      label: 'Delivery Type:',
      value: orderDetails[3.2]?.transport?.deliveryType ?? '--',
    },
    ...(orderDetails[3.2]?.transport?.deliveryType === 'ownCarriage'
      ? [
          {
            label: 'Issuing Store:',
            value: orderDetails[3.2]?.transport?.issuingStore,
          },
        ]
      : []),
    {
      label: 'Grand Total:',
      value: orderDetails?.grandTotal ?? '---',
      isBold: true,
    },
  ];
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Order Details" />
      <View style={styles.accordion}>
        <TouchableOpacity
          onPress={() => toggleAccordion(!expandedOrder)}
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
          ]}>
          <DMSansSemiBold style={styles.title} name="Order List" />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        {expandedOrder && <DetailsContainer details={details} />}
      </View>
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
