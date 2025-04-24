import {StyleSheet, View} from 'react-native';
import React from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';
import {DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';

const TransportView = ({
  expandedOrder,
  toggleAccordion,
  orderDetails,
  transportModes,
  issuingStore,
  fetchOrderPrice,
  fetchIssingStores,
  resetIssuingStores,
  setTempData,
  tempData,
}) => {
  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Transport" />
      <ButtonMapping
        optionDetails={transportModes}
        state={tempData?.deliveryType}
        handleSelection={e => {
          resetIssuingStores();
          if (
            e?.value === 'ownCarriage' &&
            orderDetails['3.1']?.location?.value === 'Warehouse'
          ) {
            fetchIssingStores();
          } else {
            fetchOrderPrice(e);
          }
          setTempData(prevTempData => ({
            ...prevTempData,
            issuingStore: '',
            deliveryType: e,
          }));
        }}
      />
      {orderDetails['3.1']?.location?.value === 'Warehouse' &&
      tempData?.deliveryType?.value === 'ownCarriage' ? (
        <>
          <DMSansSemiBold style={styles.header} name="Issuing Store" />
          <ButtonMapping
            showIcon={false}
            optionDetails={issuingStore}
            state={tempData.issuingStore}
            handleSelection={e => {
              setTempData(prevTempData => ({...prevTempData, issuingStore: e}));
              fetchOrderPrice(tempData?.deliveryType, e);
            }}
          />
        </>
      ) : null}
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
    </View>
  );
};

export default TransportView;

const styles = StyleSheet.create({
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
});
