import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DetailsContainer, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import LinearGradient from 'react-native-linear-gradient';
import {formatCurrency} from '../../../utils';

const OrderDetailView = ({
  orderDetails,
  toggleAccordion,
  expandedOrder,
  boxColor,
  borderColor,
}) => {
  let details = [
    {
      label: 'Order Type:',
      value: orderDetails[1.1]?.orderType?.orderType?.value ?? '--',
    },
    orderDetails[1.1]?.orderType?.paymentTerms?.value && {
      label: 'Payment Term:',
      value: orderDetails[1.1]?.orderType?.paymentTerms?.label ?? '--',
    },
    {label: 'Product:', value: orderDetails[2.1]?.product?.Description ?? '--'},
    {label: 'Quantity (BAG):', value: orderDetails[2.2]?.quantity ?? '--'},
    {
      label: 'Price (BAG):',
      value: orderDetails[2.1]?.product?.price
        ? formatCurrency(orderDetails[2.1]?.product?.price)
        : '--',
    },
    {label: 'Location:', value: orderDetails[3.1]?.location?.value ?? '--'},
    {
      label: 'Delivery Type:',
      value: orderDetails[4.1]?.transport?.deliveryType?.label ?? '--',
    },
    ...(orderDetails[4.1]?.transport?.deliveryType?.value === 'ownCarriage' &&
    orderDetails[3.1]?.location?.value !== 'Plant'
      ? [
          {
            label: 'Issuing Store:',
            value: orderDetails[4.1]?.transport?.issuingStore?.label,
          },
        ]
      : []),
  ]?.filter(Boolean);

  const Wrapper = boxColor ? LinearGradient : View;
  return (
    <View>
      <Wrapper
        colors={boxColor}
        style={[styles.accordion, borderColor ?? COLORS.white]}>
        <TouchableOpacity
          onPress={() => toggleAccordion(!expandedOrder)}
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
            borderColor,
          ]}>
          <DMSansSemiBold style={styles.title} name="Order Summary" />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        {expandedOrder && (
          <DetailsContainer
            details={details}
            customStyleContainer={styles.accordionBody}
          />
        )}
        <View style={[styles.accordionFooter, borderColor]}>
          <DMSansSemiBold style={styles.grandTotalLabel} name="Grand Total" />
          <DMSansSemiBold
            style={styles.grandTotalValue}
            name={
              orderDetails[2.1]?.product?.price
                ? formatCurrency(orderDetails[2.1]?.product?.price)
                : '--'
            }
          />
        </View>
      </Wrapper>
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
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: vh * 2,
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
    height: vh * 2.5,
    objectFit: 'contain',
  },
  accordionBody: {
    backgroundColor: null,
    padding: 0,
  },
  accordionFooter: {
    borderTopWidth: 1,
    borderColor: COLORS.black + 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: vh * 2,
  },
  grandTotalLabel: {
    fontSize: vw * 4.5,
  },
  grandTotalValue: {
    fontSize: vw * 4.5,
  },
});
