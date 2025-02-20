import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';

import {DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import StepNavigationButtonView from './StepNavigationButtonView';

const TransportView = ({
  id,
  handleOrderDetail,
  step,
  expandedOrder,
  toggleAccordion,
  orderDetails,
}) => {
  const [transport, setTransport] = useState('own carriage');
  const transportModes = [
    ...(orderDetails[3.1]?.location === 'Plant'
      ? [
          {
            label: 'Company Carriage',
            value: 'companyCarriage',
            icon: icons.companyTruck,
          },
        ]
      : []),
    {
      label: 'Own Carriage',
      value: 'ownCarriage',
      icon: icons.personalTruck,
    },
  ];

  const IssuingStore = [
    {label: 'Karachi', value: 'karachi'},
    {label: 'Hyderabad', value: 'hyderabad'},
    {label: 'Sajawala', value: 'Sajawala'},
    {label: 'Mirpur', value: 'Mirpur'},
    {label: 'Badin', value: 'Badin'},
  ];

  const handlePress = () => {
    handleOrderDetail({
      value: transport,
      property: 'transport',
      step: step,
      id,
    });
  };
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Transport" />
      <ButtonMapping
        optionDetails={transportModes}
        state={transport.deliveryType}
        handleSelection={e => setTransport({...transport, deliveryType: e})}
      />
      {transport.deliveryType === 'ownCarriage' ? (
        <>
          <DMSansSemiBold style={styles.header} name="Issuing Store" />

          <ButtonMapping
            showIcon={false}
            optionDetails={IssuingStore}
            state={transport.issuingStore}
            handleSelection={e => setTransport({...transport, issuingStore: e})}
          />
        </>
      ) : null}

      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <StepNavigationButtonView handleNext={handlePress} />
    </View>
  );
};

export default TransportView;

const styles = StyleSheet.create({
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
});
