import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {
  DMSansSemiBold,
  Loading,
  NoData,
  NotoNastaliqRegular,
} from '../../../components';

const ProductSelectionView = ({
  handleOrderDetail,
  products,
  step,
  id,
  productsLoading,
  returnProductImage,
}) => {
  const handlePress = item => {
    handleOrderDetail({value: item, property: 'product', step: step, id: id});
  };
  return (
    <View style={styles.container}>
      {/* <View style={styles.searchSection}>
        <TextInput
          placeholderTextColor={COLORS.black + 88}
          style={styles.input}
          placeholder="Search Product"
        />
        <Image source={icons.search} />
      </View> */}
      <DMSansSemiBold style={styles.header} name="Related Products" />
      <View style={styles.productsContainer}>
        {products?.length > 0
          ? products?.map(product => (
              <TouchableOpacity
                onPress={() => handlePress(product)}
                style={styles.product}
                key={product?.Material}>
                <Image
                  source={returnProductImage(product)}
                  style={styles.productImage}
                />
                <DMSansSemiBold
                  style={styles.productLabel}
                  name={product?.Description}
                />
                <NotoNastaliqRegular
                  style={styles.productLabel}
                  name={product?.UrduDesc}
                />
              </TouchableOpacity>
            ))
          : !productsLoading && <NoData />}
      </View>
      {productsLoading && <Loading />}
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
    color: COLORS.black,
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
  },
  productsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: vh * 2,
  },
  product: {
    width: '32%',
    justifyContent: 'center',
    marginLeft: '1%',
    alignItems: 'center',
    borderRadius: vw * 2,
    paddingHorizontal: vw,
    marginBottom: vh,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 2,
  },
  productLabel: {fontSize: vw * 3, marginTop: vh * 0.5},
  productImage: {
    height: vh * 8,
    width: '100%',
    resizeMode: 'contain',
  },
});
