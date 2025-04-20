import {Image, StyleSheet, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {DMSansBold, DMSansSemiBold} from '../../../components';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {images} from '../../../assets';
import OrderDetailView from './OrderDetailView';
import StepNavigationButtonView from './StepNavigationButtonView';
import {useDispatch} from 'react-redux';
import {setErrorModal} from '../../../redux/generalSlice';

const ProductQuantityView = ({
  orderDetails,
  handleOrderDetail,
  toggleAccordion,
  expandedOrder,
  step,
  id,
  handleCancelOrder,
  scrollToTop,
}) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState('');
  const handleQuantity = () => {
    let _qunantity = parseFloat(quantity);
    if (_qunantity > 0) {
      handleOrderDetail({
        property: 'quantity',
        value: quantity,
        step: step,
        id: id,
      });
    } else {
      dispatch(
        setErrorModal({
          show: true,
          message: 'Quantity should be greater than 0',
        }),
      );
    }
  };

  const handleChange = text => {
    const digitsOnly = text.replace(/[^0-9]/g, '');
    const cleaned = digitsOnly.replace(/^0+(?=\d)/, '');
    setQuantity(cleaned);
  };

  return (
    <>
      <View style={styles.accordion}>
        <View style={styles.headerRow}>
          <DMSansBold style={styles.title} name="Product Quantity" />
        </View>
        <View style={styles.quantityContainer}>
          <View style={styles.productImage}>
            <Image source={images.mopBag} style={styles.image} />
          </View>
          <View style={styles.selectionContainer}>
            <DMSansSemiBold
              style={styles.productName}
              name={orderDetails[2.1]?.product?.Description}
            />
            <View style={styles.bagContainer}>
              <DMSansSemiBold
                style={styles.bagsPlaceholder}
                name={'Enter Bags'}
              />
              <TextInput
                value={quantity}
                placeholderTextColor={COLORS.black + '88'}
                onChangeText={handleChange}
                keyboardType="number-pad"
                placeholder="Enter Bags"
                maxLength={5}
                style={styles.inputContainer}
              />
            </View>

            {/* <View style={styles.quantitySelector}>
              <TouchableOpacity style={styles.box} onPress={decrement}>
                <DMSansSemiBold style={styles.productName} name="-" />
              </TouchableOpacity>
              <DMSansSemiBold style={styles.productName} name={quantity} />
              <TouchableOpacity style={styles.box} onPress={increment}>
                <DMSansSemiBold style={styles.productName} name="+" />
              </TouchableOpacity>
              <DMSansSemiBold style={styles.productName} name="Bags" />
            </View> */}
          </View>
        </View>
        {/* )} */}
      </View>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
        borderColor={{borderColor: COLORS.orange + 22}}
      />
      <StepNavigationButtonView
        scrollToTop={scrollToTop}
        handleNext={handleQuantity}
        handleCancelOrder={handleCancelOrder}
      />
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
    height: vh * 10,
    gap: vw * 3,
  },
  productImage: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: vw * 2,
    width: vw * 20,
    backgroundColor: COLORS.appBackground,
    borderRadius: vw * 2,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  productName: {
    textAlign: 'left',
    fontSize: vw * 2.7,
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
  quantitySelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: vw * 2,
  },
  box: {
    borderRadius: vw,
    borderWidth: 2,
    borderColor: COLORS.black + 22,
    height: vw * 7,
    width: vw * 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    padding: 0,
    paddingLeft: vw * 2,
    height: vh * 5.5,
    color: COLORS.black,
    width: '100%',
    borderWidth: 1,
    borderRadius: vw * 2,
    borderColor: COLORS.black + 22,
  },
  bagContainer: {
    width: '100%',
  },
  bagsPlaceholder: {
    color: COLORS.black,
    fontSize: vh * 1.6,
    textAlign: 'left',
    bottom: vh,
  },
});
