import React from 'react';
import OftRegistrationView from '../../views/OftRegistrationView';
import useOftRegistrationViewModel from '../../viewmodels/useOftRegistrationViewModel';

const OftRegistration = ({navigation}) => {
  const {states, functions} = useOftRegistrationViewModel({navigation});
  const {data} = states;
  const {onPressMenu} = functions;

  return <OftRegistrationView data={data} onPressMenu={onPressMenu} />;
};

export default OftRegistration;
