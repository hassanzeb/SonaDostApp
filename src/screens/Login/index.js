import React from 'react';
import LoginView from '../../views/LoginView';
import useLoginViewModel from '../../viewmodels/useLoginViewModel';

const Login = () => {
  const {functions, states} = useLoginViewModel();
  const {onPressLogin, onPressSignUp, onPressForgotPassword, setterForApiData} =
    functions;
  const {deviceId, buttonText, heading, subHeading, urduText, data} = states;
  return (
    <LoginView
      deviceId={deviceId}
      buttonText={buttonText}
      heading={heading}
      urduText={urduText}
      subHeading={subHeading}
      onPressLogin={onPressLogin}
      onPressSignUp={onPressSignUp}
      setterForApiData={setterForApiData}
      data={data}
      onPressForgotPassword={onPressForgotPassword}
    />
  );
};

export default Login;
