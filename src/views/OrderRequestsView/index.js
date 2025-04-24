import React from 'react';
import {FlatList, View} from 'react-native';
import {icons} from '../../assets';
import styles from './styles';
import {Loading, NoData, SingleRequestView} from '../../components';
import {COLORS} from '../../theme/colors';
import {cleanNumber, formatCurrency} from '../../utils';

const OrderRequestsView = ({data, loading, status, onPressView}) => {
  const renderItem = ({item, index}) => (
    <SingleRequestView
      key={index}
      topButtonTextColor={COLORS.white}
      iconInCircleView={
        item?.PaymentMode === '01'
          ? icons.cashCircleIcon
          : item?.PaymentMode === '02'
          ? icons.creditCircleIcon
          : icons.dcfCircleIcon
      }
      titleStyle={styles.titleStyle}
      title={`Request ID:${item?.ReqId}`}
      titleValue={`${item?.CustomerDesc} (${item?.Customer})`}
      leftIcon={icons.productQty}
      topSideButtonName={'View'}
      topButtonIcon={
        status === '02'
          ? icons.stepperTick
          : status === '03' || status == '05'
          ? icons.close
          : null
      }
      onPressButton={() => onPressView(item)}
      topButtonIconTintColor={COLORS.white}
      leftTitle={'Product Quantity'}
      leftTitleValue={`${cleanNumber(item?.Quantity)} Bags`}
      rightIcon={icons.coins}
      rightTitle={'Amount'}
      rightTitleValue={item?.Price ? formatCurrency(item?.Price) : '--'}
      lastRowLeftTitle={`Product: ${item?.ProductDesc}`}
      topButtonColor={
        status === '02'
          ? COLORS.approvedButtonGradient
          : status === '03' || status === '05'
          ? COLORS.rejectedButtonGradient
          : null
      }
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.ReqId}
        renderItem={renderItem}
      />
    </View>
  );
};

export default OrderRequestsView;
