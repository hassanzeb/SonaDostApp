import {Image, StyleSheet, TextInput, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import OrderDetailView from './OrderDetailView';
import StepNavigationButtonView from './StepNavigationButtonView';
import {DMSansSemiBold} from '../../../components';
import {images} from '../../../assets';

const OrderTypeView = ({
  orderDetails,
  toggleAccordion,
  expandedOrder,
  handleCancelOrder,
  handleSubmit,
  handleOrderDetail,
  id,
  step,
  scrollToTop,
}) => {
  const onChangeText = value => {
    handleOrderDetail({value, property: 'remarks', step, id});
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={images.mopBag} style={styles.image} />
      </View>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <View style={styles.remarkContainer}>
        <DMSansSemiBold style={styles.header} name="Remarks" />
        <TextInput
          onChangeText={onChangeText}
          placeholder="Enter remarks"
          style={styles.input}
          multiline
        />
      </View>
      <StepNavigationButtonView
        handleNext={handleSubmit}
        scrollToTop={scrollToTop}
        handleCancelOrder={handleCancelOrder}
        label="Submit"
      />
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
  },
  image: {
    height: '80%',
    width: '80%',
    resizeMethod: 'scale',
    resizeMode: 'contain',
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  remarkContainer: {gap: vh * 1},
  input: {
    backgroundColor: COLORS.white,
    textAlign: 'left',
    paddingHorizontal: vw * 4,
    paddingVertical: vw * 4,
    textAlignVertical: 'top',
    borderRadius: vw * 5,
    borderWidth: 1,
    borderColor: COLORS.black + 22,
    height: vh * 15,
    fontSize: vw * 4,
    flexWrap: 'wrap',
  },
});
