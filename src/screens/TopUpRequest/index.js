import React from 'react'
import useTopUpRequestViewModel from '../../viewmodels/useTopUpRequestViewModel'
import TopUpRequestView from '../../views/TopUpRequestView'

const TopUpRequest = () => {
    const {states} = useTopUpRequestViewModel();
    const {data} = states;

  return (
    <TopUpRequestView data={data}/>
  )
}

export default TopUpRequest