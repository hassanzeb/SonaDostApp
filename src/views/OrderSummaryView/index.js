import {Image, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  DetailsContainer,
  DMSansRegular,
  DMSansSemiBold,
} from '../../components';
import styles from './style';
import {icons} from '../../assets';

const OrderSummaryView = (details, toggleAccordion, expandedOrder) => {
  let orderDetails = [
    {label: 'Order Type:', value: '--'},
    {
      label: 'Product:',
      value: '--',
    },
    {label: 'Quantity (BAG):', value: '--'},
    {
      label: 'Price (BAG):',
      value: '--',
    },
    {label: 'Location:', value: '--'},
    {
      label: 'Delivery Type:',
      value: '--',
    },
    ...(details[3.2]?.transport?.deliveryType === 'ownCarriage'
      ? [
          {
            label: 'Issuing Store:',
            value: details[3.2]?.transport?.issuingStore,
          },
        ]
      : []),
  ];
  let financialInstrumentDetails = [
    {label: 'Instrument:', value: details?.orderType},
    {label: 'Doc Date:', value: details?.product?.productName},
    {label: 'Amount:', value: details?.grandTotal},
  ];
  return (
    <View>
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
        {expandedOrder && (
          <DetailsContainer
            details={orderDetails}
            customStyleContainer={styles.accordionBody}
          />
        )}
        <View style={styles.accordionFooter}>
          <DMSansSemiBold style={styles.grandTotalLabel} name="Grand Total" />
          <DMSansRegular
            style={styles.grandTotalValue}
            name={details?.grandTotal ?? '---'}
          />
        </View>
      </View>
      <DMSansSemiBold style={styles.header} name="Order Details" />
      <TouchableOpacity style={styles.accordion}>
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
