import React from 'react'
import QuotaSummaryView from '../../views/QuotaSummaryView'
import useQuotaSummaryViewModel from '../../viewmodels/useQuotaSummaryViewModel'

const QuotaSummary = () => {
  const {states} = useQuotaSummaryViewModel();
  const {data} = states;

  return (
    <QuotaSummaryView data={data}/>
  )
}

export default QuotaSummary