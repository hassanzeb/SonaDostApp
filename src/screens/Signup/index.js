import React from 'react';
import SignupView from '../../views/SignupView.js';
import useSignupViewModel from '../../viewmodels/useSignupViewModel.js';

const Signup = () => {
  const {states, functions} = useSignupViewModel();
  const {
    payload,
    buttonText,
    heading,
    passwordValidationText,
    subHeading,
    urduText,
  } = states;
  const {setpayload, handleSubmit, onPressBack} = functions;
  return (
    <SignupView
      payload={payload}
      heading={heading}
      buttonText={buttonText}
      passwordValidationText={passwordValidationText}
      subHeading={subHeading}
      urduText={urduText}
      setpayload={setpayload}
      handleSubmit={handleSubmit}
      onPressBack={onPressBack}
    />
  );
};

export default Signup;
