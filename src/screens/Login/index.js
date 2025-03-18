import React from 'react';
import LoginView from '../../views/LoginView';
import useLoginViewModel from '../../viewmodels/useLoginViewModel';

const Login = () => {
  const {functions, states} = useLoginViewModel();
  const {onPressLogin, onPressSignUp, onPressForgotPassword, onChangeText} =
    functions;
  const {deviceId, buttonText, heading, subHeading, urduText, payload} = states;
  return (
    <LoginView
      deviceId={deviceId}
      buttonText={buttonText}
      heading={heading}
      urduText={urduText}
      subHeading={subHeading}
      onPressLogin={onPressLogin}
      onPressSignUp={onPressSignUp}
      onChangeText={onChangeText}
      payload={payload}
      onPressForgotPassword={onPressForgotPassword}
    />
  );
};

export default Login;
