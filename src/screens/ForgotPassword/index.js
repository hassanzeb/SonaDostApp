import React from 'react';
import ForgotPasswordView from '../../views/ForgotPasswordView';
import useForgotPasswordViewModel from '../../viewmodels/useForgotPasswordViewModal';

const ForgotPassword = () => {
  const {states, functions} = useForgotPasswordViewModel();
  const {sent, buttonText, heading, subHeading, urduText, data, loading} =
    states;
  const {onPressForgotPassword, onPressLogin, onPressBack, setterForApiData} =
    functions;
  return (
    <ForgotPasswordView
      onPressForgotPassword={onPressForgotPassword}
      onPressLogin={onPressLogin}
      sent={sent}
      buttonText={buttonText}
      heading={heading}
      subHeading={subHeading}
      urduText={urduText}
      onPressBack={onPressBack}
      data={data}
      setterForApiData={setterForApiData}
      loading={loading}
    />
  );
};

export default ForgotPassword;
