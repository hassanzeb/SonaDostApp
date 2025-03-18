import React from 'react';
import ForgotPasswordView from '../../views/ForgotPasswordView';
import useForgotPasswordViewModel from '../../viewmodels/useForgotPasswordViewModal';

const ForgotPassword = () => {
  const {states, functions} = useForgotPasswordViewModel();
  const {email, sent, buttonText, heading, subHeading, urduText} = states;
  const {onPressForgotPassword, onChangeText, onPressLogin, onPressBack} =
    functions;
  return (
    <ForgotPasswordView
      email={email}
      onPressForgotPassword={onPressForgotPassword}
      onChangeText={onChangeText}
      onPressLogin={onPressLogin}
      sent={sent}
      buttonText={buttonText}
      heading={heading}
      subHeading={subHeading}
      urduText={urduText}
      onPressBack={onPressBack}
    />
  );
};

export default ForgotPassword;
