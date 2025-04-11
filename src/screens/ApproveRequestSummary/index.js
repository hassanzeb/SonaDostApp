import React from 'react'
import ApproveRequestSummaryView from '../../views/ApproveRequestSummaryView'
import useApproveRequestSummaryViewModel from '../../viewmodels/useApproveRequestSummaryViewModel'

const ApproveRequestSummary = () => {
    const {states} = useApproveRequestSummaryViewModel();
    const {data} = states;
  return (
    <ApproveRequestSummaryView data={data}/>
  )
}

export default ApproveRequestSummary