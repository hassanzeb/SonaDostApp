import React from 'react';
import DisclaimerView from '../../views/DisclaimerView';
import useDisclaimerViewModel from '../../viewmodels/useDisclaimerViewModel';

const Disclaimer = () => {
  const {functions} = useDisclaimerViewModel();
  const {onPresssIAgree} = functions;
  return <DisclaimerView onPresssIAgree={onPresssIAgree} />;
};
export default Disclaimer;
