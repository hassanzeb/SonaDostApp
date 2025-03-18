import React from 'react';
import ForgotPasswordView from '../../views/ForgotPasswordView';
import useForgotPasswordViewModel from '../../viewmodels/useForgotPasswordViewModal';

const ForgetPassword = () => {
  const {states, functions} = useForgotPasswordViewModel();
  const {email, sent} = states;
  const {onPressForgotPassword, onChangeText, onPressLogin, onPressBack} =
    functions;
  return (
    <ForgotPasswordView
      email={email}
      onPressForgotPassword={onPressForgotPassword}
      onChangeText={onChangeText}
      onPressLogin={onPressLogin}
      sent={sent}
      onPressBack={onPressBack}
    />
  );
};

export default ForgetPassword;
