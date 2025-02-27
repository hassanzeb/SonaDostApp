import React from 'react';
import useSalesOrderRequestViewModel from '../../viewmodels/useSalesOrderRequestViewModel';
import SalesOrderRequestView from '../../views/SalesOrderRequestView';

const SalesOrderRequest = ({navigation}) => {
  const {states, functions} = useSalesOrderRequestViewModel({navigation});
  const {data, filteredData, selectedStatus, showRemarksModal, remarksDetails} =
    states;
  const {onPressOrderNow, setSelectedStatus, onPressRemarks, handleCloseModal} =
    functions;
  return (
    <SalesOrderRequestView
      data={data}
      filteredData={filteredData}
      setSelectedStatus={setSelectedStatus}
      selectedStatus={selectedStatus}
      onPressOrderNow={onPressOrderNow}
      onPressRemarks={onPressRemarks}
      showRemarksModal={showRemarksModal}
      handleCloseModal={handleCloseModal}
      remarksDetails={remarksDetails}
    />
  );
};

export default SalesOrderRequest;
