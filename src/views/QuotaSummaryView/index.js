import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {
  DMSansBold,
  InputField,
  Loading,
  NoData,
  SingleRequestView,
} from '../../components';

const QuotaSummaryView = ({
  data,
  onPressView,
  loading,
  selectedProduct,
  setSearch,
  search,
  filterData,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleRequestView
        key={index}
        onPressButton={() => onPressView(item, selectedProduct)}
        iconInCircleView={icons.dealer}
        titleValue={
          selectedProduct
            ? `${item?.Customer}-(${item?.CustomerName})`
            : `${item?.Name}-(${item?.Customer})`
        }
        title={'Dealer Name'}
        leftIcon={icons.productQty}
        leftTitle={'Allocated Quota'}
        leftTitleValue={item?.Allocated + ' MT'}
        rightIcon={icons.coins}
        rightTitle={'Available Quota'}
        rightTitleValue={item?.Available + ' MT'}
        topSideButtonName={'View'}
      />
    );
  };

  return (
    <View style={styles.container}>
      {selectedProduct && (
        <DMSansBold
          style={styles.selectedProduct}
          name={selectedProduct?.label}
        />
      )}
      <InputField
        onChangeText={setSearch}
        value={search}
        setIcon={icons.searchIcon}
        placeholder="Search"
        containerStyle={styles.search}
      />
      <FlatList
        data={search ? filterData : data}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default QuotaSummaryView;
