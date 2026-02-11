import React from 'react';
import SignupView from '../../views/SignupView';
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
    data,
    deviceId,
    loading,
    selectedRole,
    deviceName,
    dealerVerifyLoading,
    isDealerExistOnThisDevice,
  } = states;
  const {
    setpayload,
    handleSubmit,
    onPressBack,
    checkForError,
    setterForApiData,
    onPressRole,
    validatePassword,
    copyToClipboard,
  } = functions;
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
      checkForError={checkForError}
      setterForApiData={setterForApiData}
      copyToClipboard={copyToClipboard}
      data={data}
      deviceId={deviceId}
      loading={loading}
      onPressRole={onPressRole}
      selectedRole={selectedRole}
      validatePassword={validatePassword}
      deviceName={deviceName}
      dealerVerifyLoading={dealerVerifyLoading}
      isDealerExistOnThisDevice={isDealerExistOnThisDevice}
    />
  );
};

export default Signup;
