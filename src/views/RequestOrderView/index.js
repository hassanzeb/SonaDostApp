import React from 'react';
import {View} from 'react-native';
import styles from './styles';

import {
  OrderTypeSelectionView,
  OrderTypeView,
  ProductQuantityView,
  ProductSelectionView,
  StepperView,
  TransportView,
} from './components';
import {icons} from '../../assets';

const RequestOrderView = ({
  orderDetails,
  expandedOrder,
  toggleAccordion,
  handleOrderDetail,
  currentStep,
  products,
}) => {
  const locations = [
    {label: 'Plant', value: 'Plant', icon: icons.building},
    {label: 'Warehouse', value: 'Warehouse', icon: icons.warehouse},
  ];

  const steps = [
    {
      label: 'Order Type',
      component: (
        <OrderTypeSelectionView
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
        />
      ),
    },
    {
      label: 'Choose Product',
      component: (
        <ProductSelectionView
          handleOrderDetail={handleOrderDetail}
          products={products}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
        />
      ),
    },
    {
      label: 'Choose Product Quantity',
      component: (
        <ProductQuantityView
          handleOrderDetail={handleOrderDetail}
          orderDetails={orderDetails}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
        />
      ),
    },
    {
      label: 'Choose Transport Mode',
      component: (
        <TransportView
          orderDetails={orderDetails}
          handleOrderDetail={handleOrderDetail}
          id="location"
          details={locations}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
        />
      ),
    },
    {
      label: 'Order Summary',
      component: (
        <OrderTypeView
          orderDetails={orderDetails}
          handleOrderDetail={handleOrderDetail}
          expandedOrder={expandedOrder}
          toggleAccordion={toggleAccordion}
        />
      ),
    },
    {label: 'Order Summary'},
  ];

  return (
    <View style={styles.container}>
      <StepperView steps={steps} currentStep={currentStep} />
      {steps[currentStep - 1]?.component}
    </View>
  );
};

export default RequestOrderView;
