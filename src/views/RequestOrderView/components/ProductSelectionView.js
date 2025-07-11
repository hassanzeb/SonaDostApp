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
import {
  DMSansSemiBold,
  Loading,
  NoData,
  NotoNastaliqRegular,
} from '../../../components';
import {icons} from '../../../assets';

const ProductSelectionView = ({
  handleOrderDetail,
  products,
  step,
  id,
  productsLoading,
  returnProductImage,
  search,
  setSearch,
  filterData,
}) => {
  const handlePress = item => {
    handleOrderDetail({value: item, property: 'product', step: step, id: id});
  };
  const displayProducts = search ? filterData : products;
  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <TextInput
          placeholderTextColor={COLORS.black + 88}
          style={styles.input}
          setIcon={icons.searchIcon}
          placeholder="Search Product"
          onChangeText={setSearch}
          value={search}
        />
        <View style={styles.searchIconContainer}>
          <Image style={styles.search} source={icons.search} />
        </View>
      </View>
      <DMSansSemiBold style={styles.header} name="Related Products" />
      <View style={styles.productsContainer}>
        {displayProducts?.length > 0
          ? displayProducts?.map(product => (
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
    marginBottom: vh * 3,
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    height: vh * 6.5,
    borderRadius: vw * 2,
    paddingHorizontal: vw * 2,
    borderColor: COLORS.black + 22,
    marginBottom: vh * 2,
  },
  input: {
    color: COLORS.black,
    width: '85%',
    alignSelf: 'center',
  },

  searchIconContainer: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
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
  productLabel: {
    fontSize: vw * 3,
    marginTop: vh * 0.5,
  },
  productImage: {
    height: vh * 7,
    width: '100%',
    resizeMode: 'contain',
  },
});
