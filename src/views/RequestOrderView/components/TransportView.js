import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import ButtonMapping from './ButtonMapping';
import OrderDetailView from './OrderDetailView';
import {DMSansSemiBold} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import StepNavigationButtonView from './StepNavigationButtonView';
import {useDispatch} from 'react-redux';
import {setErrorModal} from '../../../redux/generalSlice';

const TransportView = ({
  id,
  handleOrderDetail,
  step,
  expandedOrder,
  toggleAccordion,
  orderDetails,
  transportModes,
  issuingStore,
  handleCancelOrder,
  fetchOrderPrice,
  fetchIssingStores,
  resetIssuingStores,
  scrollToTop,
}) => {
  const dispatch = useDispatch();
  const [transport, setTransport] = useState({
    issuingStore: '',
    deliveryType: '',
  });

  const handlePress = () => {
    if (orderDetails[2.1]?.product?.price) {
      let _price = orderDetails[2.1]?.product?.price;
      if (_price > 0) {
        handleOrderDetail({
          value: transport,
          property: 'transport',
          step: step,
          id,
        });
      } else {
        dispatch(
          setErrorModal({
            show: true,
            message: 'Price should be greater than 0',
          }),
        );
      }
    }
  };

  return (
    <View>
      <DMSansSemiBold style={styles.header} name="Transport" />
      <ButtonMapping
        optionDetails={transportModes}
        state={transport.deliveryType}
        handleSelection={e => {
          resetIssuingStores();
          if (
            e?.value === 'ownCarriage' &&
            orderDetails['3.1']?.location?.value === 'Warehouse'
          ) {
            fetchIssingStores();
          } else {
            fetchOrderPrice();
          }
          setTransport({...transport, issuingStore: '', deliveryType: e});
        }}
      />
      {orderDetails['3.1']?.location?.value === 'Warehouse' &&
      transport?.deliveryType?.value === 'ownCarriage' ? (
        <>
          <DMSansSemiBold style={styles.header} name="Issuing Store" />
          <ButtonMapping
            showIcon={false}
            optionDetails={issuingStore}
            state={transport.issuingStore}
            handleSelection={e => {
              setTransport({...transport, issuingStore: e});
              fetchOrderPrice(e);
            }}
          />
        </>
      ) : null}

      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <StepNavigationButtonView
        handleNext={handlePress}
        scrollToTop={scrollToTop}
        isDisabled={
          transport?.deliveryType === '' ||
          (transport?.deliveryType === 'ownCarriage' &&
            transport?.issuingStore === '')
            ? true
            : false
        }
        handleCancelOrder={handleCancelOrder}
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
