import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';

import {DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import StepNavigationButtonView from './StepNavigationButtonView';
import {COLORS} from '../../../theme/colors';

const LocationsView = ({
  id,
  handleOrderDetail,
  step,
  expandedOrder,
  toggleAccordion,
  orderDetails,
  handleCancelOrder,
  locations,
  scrollToTop,
}) => {
  const handlePress = e => {
    scrollToTop();
    handleOrderDetail({value: e, property: 'location', step: step, id});
  };
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Location" />
      <ButtonMapping optionDetails={locations} handleSelection={handlePress} />

      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      {/* <StepNavigationButtonView
        isDisabled={site !== '' ? false : true}
        handleNext={handlePress}
        scrollToTop={scrollToTop}
        handleCancelOrder={handleCancelOrder}
      /> */}
    </View>
  );
};

export default LocationsView;

const styles = StyleSheet.create({
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
});
