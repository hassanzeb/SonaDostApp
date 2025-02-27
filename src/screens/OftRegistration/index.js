import React from 'react';
import OftRegistrationView from '../../views/OftRegistrationView';
import useOftRegistrationViewModel from '../../viewmodels/useOftRegistrationViewModel';

const OftRegistration = () => {
  const {states} = useOftRegistrationViewModel();
  const {data} = states;

  return <OftRegistrationView data={data} />;
};

export default OftRegistration;
