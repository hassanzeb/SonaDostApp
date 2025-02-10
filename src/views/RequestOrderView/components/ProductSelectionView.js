import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {icons} from '../../../assets';
import {DMSansSemiBold} from '../../../components';

const ProductSelectionView = ({handleOrderDetail, products}) => {
  const handlePress = item => {
    handleOrderDetail({value: item, property: 'product', step: 3});
  };
  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <TextInput style={styles.input} placeholder="Search Product" />
        <Image source={icons.search} />
      </View>
      <DMSansSemiBold style={styles.header} name="Related Products" />
      <View style={styles.productsContainer}>
        {products?.map(product => (
          <TouchableOpacity
            onPress={() => handlePress(product)}
            style={styles.product}
            key={product.id}>
            <Image source={product?.image} style={styles.productImage} />
            <DMSansSemiBold
              style={styles.productLabel}
              name={product?.productName}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default ProductSelectionView;

const styles = StyleSheet.create({
  container: {
    gap: vh * 2.5,
    marginBottom: vh * 3,
  },

  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderRadius: vw * 2,
    padding: vw * 2,
    borderColor: COLORS.black + 22,
  },
  input: {
    flex: 1,
    paddingRight: vw * 2,
    color: '#424242',
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  productsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    gap: vw * 2,
  },
  product: {
    justifyContent: 'center',
    alignItems: 'center',
    height: vh * 15,
    width: vw * 29,
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
    paddingVertical: vw * 2,
    gap: vw * 1,
  },
  productLabel: {fontSize: vw * 3, flexWrap: 'wrap'},
  productImage: {height: vw * 20, width: vw * 20, resizeMode: 'contain'},
});
