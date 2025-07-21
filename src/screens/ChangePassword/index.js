import React from 'react';
import ChangePasswordView from '../../views/ChangePasswordView';
import useChangePasswordViewModel from '../../viewmodels/useChangePasswordViewModel';

const ChangePassword = () => {
  const {functions, states} = useChangePasswordViewModel();
  const {
    isPasswordValid,
    data,
    passwordValidationText,
    loading,
    showConfirmationModal,
  } = states;
  const {
    validatePassword,
    setterForApiData,
    handleSubmit,
    onPressNo,
    onPressSubmit,
  } = functions;
  return (
    <ChangePasswordView
      validatePassword={validatePassword}
      isPasswordValid={isPasswordValid}
      passwordValidationText={passwordValidationText}
      data={data}
      loading={loading}
      showConfirmationModal={showConfirmationModal}
      setterForApiData={setterForApiData}
      handleSubmit={handleSubmit}
      onPressSubmit={onPressSubmit}
      onPressNo={onPressNo}
    />
  );
};

export default ChangePassword;
