import React from 'react';
import LoginView from '../../views/LoginView';
import useLoginViewModel from '../../viewmodels/useLoginViewModel';

const Login = () => {
  const {functions, states} = useLoginViewModel();
  const {onPressLogin, onPressSignUp, onPressForgotPassword} = functions;
  const {deviceId} = states;
  return (
    <LoginView
      deviceId={deviceId}
      onPressLogin={onPressLogin}
      onPressSignUp={onPressSignUp}
      onPressForgotPassword={onPressForgotPassword}
    />
  );
};

export default Login;
