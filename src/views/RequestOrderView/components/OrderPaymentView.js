import {StyleSheet, View} from 'react-native';
import React from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';
import {DMSansSemiBold, ValuePicker} from '../../../components';
import {icons} from '../../../assets';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';

const OrderPaymentView = ({
  paymentTerms,
  fetchPaymentTerms,
  tempData,
  setTempData,
}) => {
  const orderTypes = [
    {label: 'Cash', value: 'Cash', icon: icons.cashOrder},
    {label: 'Credit', value: 'Credit', icon: icons.credit},
    {label: 'DCF', value: 'DCF', icon: icons.dfc},
  ];

  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Order Type" />
      <ButtonMapping
        optionDetails={orderTypes}
        state={tempData?.orderType}
        orderDetails={OrderDetailView}
        handleSelection={e => {
          setTempData({...tempData, orderType: e, paymentTerms: null});
          if (e?.value !== 'Cash') {
            fetchPaymentTerms();
          }
        }}
      />
      {tempData && tempData?.orderType?.value == 'Credit' && (
        <ValuePicker
          onSelectValue={e => {
            setTempData({...tempData, paymentTerms: e});
          }}
          value={tempData?.paymentTerms?.label}
          list={paymentTerms}
          placeholder={'Select Payment Term'}
          labelStyle={styles.paymentTermLabel}
          label={'Payment Term'}
        />
      )}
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
  paymentTermLabel: {
    color: COLORS.black,
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
});
