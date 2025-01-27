import React from 'react';
import FertilizerView from '../../views/FertilizerView';
import useFertilizerViewModel from '../../viewmodels/useFertilizerViewModel';

const Fertilizer = () => {
  const {states} = useFertilizerViewModel();

  const {data} = states;
  return <FertilizerView data={data} />;
};
export default Fertilizer;
