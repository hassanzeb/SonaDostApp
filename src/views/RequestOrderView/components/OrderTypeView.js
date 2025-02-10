import {Image, StyleSheet, TextInput, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import OrderDetailView from './OrderDetailView';
import StepNavigationButtonView from './StepNavigationButtonView';
import {DMSansSemiBold} from '../../../components';

const OrderTypeView = ({
  orderDetails,
  handleOrderDetail,
  toggleAccordion,
  expandedOrder,
}) => {
  const handleApprove = () => {
    handleOrderDetail({property: 'status', value: 'approved', step: 5});
  };
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={orderDetails?.product?.image} style={styles.image} />
      </View>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <View>
        <DMSansSemiBold style={styles.header} name="Remarks" />
        <TextInput
          placeholder="Enter remarks"
          style={styles.remarksContainer}
          multiline
        />
      </View>
      <StepNavigationButtonView handleNext={handleApprove} />
    </View>
  );
};

export default OrderTypeView;

const styles = StyleSheet.create({
  container: {gap: vh * 2.5},
  imageContainer: {
    backgroundColor: COLORS.grey,
    height: vh * 25,
    width: '100%',
    borderRadius: vw * 10,
    justifyContent: 'center',
    alignItems: 'center',
    // paddingVertical: vh * 2,
    // paddingHorizontal: vw * 4,
  },
  image: {
    resizeMethod: 'scale',
    resizeMode: 'contain',
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  remarksContainer: {
    backgroundColor: COLORS.white,
    textAlign: 'left',
    paddingHorizontal: vw * 4,
    paddingVertical: vw * 4,
    textAlignVertical: 'top',
    borderRadius: vw * 6,
    borderWidth: 1,
    borderColor: COLORS.black + 22,
    height: vh * 15,
    fontSize: vw * 4,
    flexWrap: 'wrap',
  },
});
