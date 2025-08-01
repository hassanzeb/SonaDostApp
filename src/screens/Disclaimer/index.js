import React from 'react';
import DisclaimerView from '../../views/DisclaimerView';
import useDisclaimerViewModel from '../../viewmodels/useDisclaimerViewModel';

const Disclaimer = ({navigation}) => {
  const {functions} = useDisclaimerViewModel({navigation});
  const {onPresssIAgree} = functions;
  return <DisclaimerView onPresssIAgree={onPresssIAgree} />;
};
export default Disclaimer;
