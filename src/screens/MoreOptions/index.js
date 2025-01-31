import React from 'react';
import MoreOptionView from '../../views/MoreOptionsView';
import useMoreOptionViewModel from '../../viewmodels/useMoreOptionViewModel';

const MoreOption = () => {
  const {states} = useMoreOptionViewModel();

  const {options} = states;
  return <MoreOptionView options={options} />;
};
export default MoreOption;
