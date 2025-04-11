import React from 'react';
import FertilizerView from '../../views/FertilizerView';
import useFertilizerViewModel from '../../viewmodels/useFertilizerViewModel';

const Fertilizer = ({navigation}) => {
  const {states, functions} = useFertilizerViewModel({navigation});
  const {data} = states;
  const {onPressMenu} = functions;
  return <FertilizerView onPressMenu={onPressMenu} data={data} />;
};
export default Fertilizer;
