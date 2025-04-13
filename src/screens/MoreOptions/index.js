import React from 'react';
import MoreOptionView from '../../views/MoreOptionsView';
import useMoreOptionViewModel from '../../viewmodels/useMoreOptionViewModel';

const MoreOption = () => {
  const {states, functions} = useMoreOptionViewModel();
  const {options} = states;
  const {onPressMenu} = functions;
  return <MoreOptionView onPressMenu={onPressMenu} options={options} />;
};
export default MoreOption;
