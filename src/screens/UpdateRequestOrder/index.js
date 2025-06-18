import React from 'react';
import UpdateOrderView from '../../views/UpdateOrderView';
import useUpdateRequestOrderViewModel from '../../viewmodels/useUpdateRequestOrderViewModel';

const UpdateRequestOrder = ({navigation, route}) => {
  const {states, functions} = useUpdateRequestOrderViewModel({
    navigation,
    route,
  });
  const {
    loading,
    requestData,
    products,
    psLoading,
    issuingStores,
    showModal,
    successModal,
    message,
    paymentTerms,
  } = states;
  const {
    onPressYes,
    onChangeText,
    onSelectValue,
    onCloseModal,
    onPressNo,
    onPressSave,
  } = functions;
  return (
    <UpdateOrderView
      products={products}
      psLoading={psLoading}
      requestData={requestData}
      onPressYes={onPressYes}
      loading={loading}
      issuingStores={issuingStores}
      onChangeText={onChangeText}
      onSelectValue={onSelectValue}
      onCloseModal={onCloseModal}
      onPressNo={onPressNo}
      onPressSave={onPressSave}
      showModal={showModal}
      successModal={successModal}
      message={message}
      paymentTerms={paymentTerms}
    />
  );
};
export default UpdateRequestOrder;
