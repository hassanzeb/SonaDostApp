import React from 'react'
import NewRequestSummaryView from '../../views/NewRequestSummaryView'
import useNewRequestSummaryViewModel from '../../viewmodels/useNewRequestSummaryViewModel'

const NewRequestSummary = () => {
    const {states} = useNewRequestSummaryViewModel();
    const {data} = states;
  return (
    <NewRequestSummaryView data={data}/>
  )
}

export default NewRequestSummary