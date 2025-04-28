import React from 'react';
import LoginView from '../../views/LoginView';
import useLoginViewModel from '../../viewmodels/useLoginViewModel';

const Login = () => {
  const {functions, states} = useLoginViewModel();
  const {
    onPressLogin,
    onPressSignUp,
    onPressForgotPassword,
    setterForApiData,
    onPressToucdId,
    onPressNo,
    onPressYes,
  } = functions;
  const {
    deviceId,
    buttonText,
    heading,
    subHeading,
    urduText,
    data,
    loading,
    showBiometriModal,
    wrongAttempt,
  } = states;
  return (
    <LoginView
      deviceId={deviceId}
      buttonText={buttonText}
      heading={heading}
      urduText={urduText}
      subHeading={subHeading}
      data={data}
      loading={loading}
      showBiometricModal={showBiometriModal}
      onPressLogin={onPressLogin}
      onPressSignUp={onPressSignUp}
      setterForApiData={setterForApiData}
      onPressForgotPassword={onPressForgotPassword}
      onPressToucdId={onPressToucdId}
      onPressYes={onPressYes}
      onPressNo={onPressNo}
      wrongAttempt={wrongAttempt}
    />
  );
};

export default Login;
