import React from 'react'
import QuotaSummaryListView from '../../views/QuotaSummaryListView'
import useQuotaSummaryListViewModel from '../../viewmodels/useQuotaSummaryListViewModel';

const QuotaSummaryList = () => {
    const {states} = useQuotaSummaryListViewModel();
    const {quotaData, headers} = states;
  return (
    <QuotaSummaryListView quotaData={quotaData} headers={headers}/>
  )
}

export default QuotaSummaryList