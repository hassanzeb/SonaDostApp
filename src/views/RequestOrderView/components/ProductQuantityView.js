import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {DMSansBold, DMSansSemiBold} from '../../../components';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {icons} from '../../../assets';
import OrderDetailView from './OrderDetailView';
import StepNavigationButtonView from './StepNavigationButtonView';

const ProductQuantityView = ({
  orderDetails,
  handleOrderDetail,
  toggleAccordion,
  expandedOrder,
}) => {
  //   const [expandedOrder, setExpendedOrder] = useState(true);
  const [quantity, setQuantity] = useState('');
  const handleQuantity = () => {
    handleOrderDetail({property: 'quantity', value: quantity, step: 4});
  };
  return (
    <>
      <TouchableOpacity
        // onPress={() => setExpendedOrder(!expandedOrder)}
        style={styles.accordion}>
        <View style={styles.headerRow}>
          <DMSansBold style={styles.title} name="Select Product Quantity Bag" />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </View>
        {expandedOrder && (
          <View style={styles.quantityContainer}>
            <View style={styles.productImage}>
              <Image
                source={orderDetails?.product?.image}
                //   style={styles.productImage}
              />
            </View>
            <View style={styles.selectionContainer}>
              <DMSansSemiBold
                style={styles.productName}
                name={orderDetails?.product?.productName}
              />
              <TextInput
                onChangeText={text => setQuantity(text)}
                style={styles.input}
                inputMode="numeric"
                maxLength={5}
              />
            </View>
          </View>
        )}
      </TouchableOpacity>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <StepNavigationButtonView handleNext={handleQuantity} />
    </>
  );
};

export default ProductQuantityView;

const styles = StyleSheet.create({
  accordion: {
    backgroundColor: COLORS.white,
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
    borderColor: COLORS.black + 22,
    borderWidth: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: vw * 4,
  },
  accordionIcon: {
    width: vw * 5,
    height: vh * 3,
  },
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: vh * 2,
    gap: vw * 3,
  },
  productImage: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: vw * 10,
    height: vh * 10,
    width: vw * 20,
    backgroundColor: COLORS.appBackground,
    borderRadius: vw * 2,
  },
  productName: {
    fontSize: vw * 5,
    color: COLORS.black,
  },
  selectionContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'baseline',
    gap: vh * 1,
  },
  input: {
    paddingVertical: vh * 1.5,
    borderWidth: 2,
    borderColor: COLORS.black + 22,
    textAlign: 'left',
    borderRadius: vw * 4,
    fontSize: vw * 4.25,
    width: '30%',
    fontWeight: '500',
    paddingLeft: vw * 3,
  },
});
