import React from 'react';
import SignupView from '../../views/SignupView.js';
import useSignupViewModel from '../../viewmodels/useSignupViewModel.js';

const Signup = () => {
  const {states, functions} = useSignupViewModel();
  const {payload} = states;
  const {setpayload, handleSubmit, onPressBack} = functions;
  return (
    <SignupView
      payload={payload}
      setpayload={setpayload}
      handleSubmit={handleSubmit}
      onPressBack={onPressBack}
    />
  );
};

export default Signup;
