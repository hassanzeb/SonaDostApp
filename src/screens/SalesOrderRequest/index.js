import React from 'react';
import useSalesOrderRequestViewModel from '../../viewmodels/useSalesOrderRequestViewModel';
import SalesOrderRequestView from '../../views/SalesOrderRequestView';

const SalesOrderRequest = ({navigation}) => {
  const {states, functions} = useSalesOrderRequestViewModel({navigation});
  const {
    data,
    selectedStatus,
    showRemarksModal,
    remarksDetails,
    loading,
    tabs,
    search,
    filterData,
    scrollViewRef,
  } = states;
  const {
    onPressOrderNow,
    onPressRemarks,
    handleCloseModal,
    onSelectTab,
    setSearch,
    scrollToTop,
    scrollToEnd,
  } = functions;
  return (
    <SalesOrderRequestView
      data={data}
      selectedStatus={selectedStatus}
      onPressOrderNow={onPressOrderNow}
      onPressRemarks={onPressRemarks}
      showRemarksModal={showRemarksModal}
      handleCloseModal={handleCloseModal}
      remarksDetails={remarksDetails}
      loading={loading}
      onSelectTab={onSelectTab}
      tabs={tabs}
      search={search}
      setSearch={setSearch}
      filterData={filterData}
      scrollToTop={scrollToTop}
      scrollToEnd={scrollToEnd}
      scrollViewRef={scrollViewRef}
    />
  );
};

export default SalesOrderRequest;
