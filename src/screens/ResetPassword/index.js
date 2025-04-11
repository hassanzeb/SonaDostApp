import React from 'react';
import ResetPasswordView from '../../views/ResetPasswordView';
import useResetPasswordViewModal from '../../viewmodels/useResetPasswordViewModal';

const ResetPassword = () => {
  const {states, functions} = useResetPasswordViewModal();
  const {
    showModal,
    buttonText,
    heading,
    passwordValidationText,
    subHeading,
    urduText,
  } = states;
  const {
    setNewPassword,
    setConfirmPassword,
    onPressReset,
    closeModal,
    onPressBack,
  } = functions;
  return (
    <ResetPasswordView
      setConfirmPassword={setConfirmPassword}
      onPressReset={onPressReset}
      setNewPassword={setNewPassword}
      showModal={showModal}
      onPressBack={onPressBack}
      closeModal={closeModal}
      buttonText={buttonText}
      heading={heading}
      passwordValidationText={passwordValidationText}
      subHeading={subHeading}
      urduText={urduText}
    />
  );
};

export default ResetPassword;
