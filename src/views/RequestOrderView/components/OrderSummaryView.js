import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import OrderDetailView from './OrderDetailView';
import {DetailsContainer, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';

const OrderSummaryView = (orderDetails, toggleAccordion, expandedOrder) => {
  let financialInstrumentDetails = [
    {label: 'Instrument:', value: orderDetails?.orderType},
    {label: 'Doc Date:', value: orderDetails?.product?.productName},
    {label: 'Amount:', value: orderDetails?.grandTotal},
  ];
  return (
    <View>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <DMSansSemiBold style={styles.header} name="Order Details" />
      <TouchableOpacity
        // onPress={() => toggleAccordion(!expandedOrder)}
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

        <DetailsContainer details={financialInstrumentDetails} />
      </TouchableOpacity>
    </View>
  );
};

export default OrderSummaryView;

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
