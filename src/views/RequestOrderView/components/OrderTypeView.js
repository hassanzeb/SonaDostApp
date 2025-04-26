import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import OrderDetailView from './OrderDetailView';
import {DMSansBold} from '../../../components';

const OrderTypeView = ({
  orderDetails,
  toggleAccordion,
  expandedOrder,
  returnProductImage,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={returnProductImage(orderDetails[2.1]?.product)}
          style={styles.image}
        />
      </View>
      <DMSansBold style={styles.disclaimerText} name={'Disclaimer'} />
      <DMSansBold
        style={styles.disclaimerPoints}
        name={
          '1.THIS ORDER IS SUBJECT TO AVAILABILITY OF PRODUCT AND TRANSPORT.'
        }
      />
      <DMSansBold
        style={styles.disclaimerPoints}
        name={'2.THIS ORDER IS SUBJECT TO ANY PRICE CHANGE'}
      />

      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
    </View>
  );
};

export default OrderTypeView;

const styles = StyleSheet.create({
  container: {
    marginTop: vh,
  },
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
  disclaimerText: {
    marginVertical: vh,
    textAlign: 'left',
    fontSize: vw * 4,
  },
  disclaimerPoints: {
    marginVertical: vh,
    fontSize: vw * 3.2,
    color: COLORS.rejected,
    textAlign: 'left',
  },
});
