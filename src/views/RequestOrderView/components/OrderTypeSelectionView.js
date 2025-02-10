import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {icons} from '../../../assets';

const OrderTypeSelectionView = ({handleOrderDetail}) => {
  const handlePress = item => {
    handleOrderDetail({value: item, property: 'orderType', step: 2});
  };
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Order Type" />
      <View style={styles.orderTypeContainer}>
        <TouchableOpacity
          onPress={() => handlePress('Cash Order')}
          style={styles.orderTypeSubcontainer}>
          <Image style={styles.orderTypeImgage} source={icons.cashOrder} />
          <DMSansSemiBold style={styles.orderTypeText} name="Cash Order" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handlePress('Credit')}
          style={styles.orderTypeSubcontainer}>
          <Image style={styles.orderTypeImgage} source={icons.credit} />
          <DMSansSemiBold style={styles.orderTypeText} name="Credit" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handlePress('DCF')}
          style={styles.orderTypeDcf}>
          <Image style={styles.orderTypeImgage} source={icons.dfc} />
          <DMSansSemiBold style={styles.orderTypeText} name="DCF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OrderTypeSelectionView;

const styles = StyleSheet.create({
  orderTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    marginBottom: vh * 2,
    gap: vw * 2,
  },
  orderTypeSubcontainer: {
    display: 'flex',
    width: vw * 45,
    backgroundColor: COLORS.orange,
    borderRadius: vw * 3,
    paddingVertical: vh * 1.5,
    alignItems: 'center',
    marginBottom: vh * 2,
    gap: vh * 1,
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
  orderTypeDcf: {
    display: 'flex',
    width: '100%',
    backgroundColor: COLORS.orange,
    borderRadius: vw * 3,
    paddingVertical: vh * 1.5,
    alignItems: 'center',
    marginBottom: vh * 2,
    gap: vh * 1,
  },
  orderTypeImgage: {
    width: vw * 10,
    height: vw * 10,
  },
  orderTypeText: {
    fontSize: vw * 3,
  },
});
