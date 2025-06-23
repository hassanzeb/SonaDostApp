import React from 'react';
import ChangePasswordView from '../../views/ChangePasswordView';
import useChangePasswordViewModel from '../../viewmodels/useChangePasswordViewModel';

const ChangePassword = () => {
  const {functions, states} = useChangePasswordViewModel();
  const {isPasswordValid, data, passwordValidationText, loading} = states;
  const {validatePassword, setterForApiData, handleSubmit} = functions;
  return (
    <ChangePasswordView
      validatePassword={validatePassword}
      isPasswordValid={isPasswordValid}
      passwordValidationText={passwordValidationText}
      data={data}
      loading={loading}
      setterForApiData={setterForApiData}
      handleSubmit={handleSubmit}
    />
  );
};

export default ChangePassword;
