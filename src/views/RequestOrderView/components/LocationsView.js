import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';

import {DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import StepNavigationButtonView from './StepNavigationButtonView';

const LocationsView = ({
  id,
  handleOrderDetail,
  step,
  expandedOrder,
  toggleAccordion,
  orderDetails,
  handleCancelOrder,
}) => {
  const [site, setSite] = useState('');
  const locations = [
    {label: 'Plant', value: 'Plant', icon: icons.factory},
    {label: 'Warehouse', value: 'Warehouse', icon: icons.building},
  ];

  const handlePress = () => {
    handleOrderDetail({value: site, property: 'location', step: step, id});
  };
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Location" />
      <ButtonMapping
        optionDetails={locations}
        state={site}
        handleSelection={e => setSite(e)}
      />

      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <StepNavigationButtonView
        handleNext={handlePress}
        handleCancelOrder={handleCancelOrder}
      />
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
