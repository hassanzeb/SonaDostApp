import React from 'react'
import useSalesOrderRequestViewModel from '../../viewmodels/useSalesOrderRequestViewModel'
import SalesOrderRequestView from '../../views/SalesOrderRequestView'

const SalesOrderRequest = () => {
    const {states} = useSalesOrderRequestViewModel();
    const {data, filteredData, setSelectedStatus, selectedStatus} = states;
  return (
    <SalesOrderRequestView data={data} 
    filteredData={filteredData}
    setSelectedStatus={setSelectedStatus}
    selectedStatus={selectedStatus}
    />
  )
}

export default SalesOrderRequest