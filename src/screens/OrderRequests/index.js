import React from 'react';
import OrderRequestsView from '../../views/OrderRequestsView';
import useOrderRequestViewModel from '../../viewmodels/useOrderRequestViewModel';

const OrderRequests = ({route, navigation}) => {
  const {status, showAllTypes} = route?.params || {};
  const {states, functions} = useOrderRequestViewModel({route, navigation});
  const {
    data,
    loading,
    search,
    filterData,
    selectedItem,
    showConfirmationModal,
    type,
    approveRejectLoading,
    message,
    showSuccessModal,
    scrollViewRef,
  } = states;
  const {
    onPressView,
    setSearch,
    onPressApproveReject,
    onPressNo,
    onPressYes,
    onCloseSuccessModal,
    scrollToTop,
    scrollToEnd,
  } = functions;
  return (
    <OrderRequestsView
      onPressView={onPressView}
      status={status}
      loading={loading}
      scrollViewRef={scrollViewRef}
      search={search}
      setSearch={setSearch}
      data={data}
      filterData={filterData}
      selectedItem={selectedItem}
      showConfirmationModal={showConfirmationModal}
      type={type}
      onPressApproveReject={onPressApproveReject}
      onPressNo={onPressNo}
      scrollToTop={scrollToTop}
      scrollToEnd={scrollToEnd}
      onPressYes={onPressYes}
      onCloseSuccessModal={onCloseSuccessModal}
      approveRejectLoading={approveRejectLoading}
      message={message}
      showSuccessModal={showSuccessModal}
    />
  );
};

export default OrderRequests;
