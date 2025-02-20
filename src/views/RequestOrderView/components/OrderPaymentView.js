import {StyleSheet, View} from 'react-native';
import React from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';

import {DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';

const OrderPaymentView = ({id, handleOrderDetail, step}) => {
  const orderTypes = [
    {label: 'Cash', value: 'Cash', icon: icons.cashOrderTwo},
    {label: 'Credit', value: 'Credit', icon: icons.credit},
    {label: 'DFC', value: 'DFC', icon: icons.dfc},
  ];

  const handlePress = item => {
    handleOrderDetail({value: item, property: 'orderType', step: step, id});
  };
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Order Type" />
      <ButtonMapping
        optionDetails={orderTypes}
        orderDetails={OrderDetailView}
        handleSelection={e => handlePress(e)}
      />
    </View>
  );
};

export default OrderPaymentView;

const styles = StyleSheet.create({
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
});
