import React from 'react';
import ResetPasswordView from '../../views/ResetPasswordView';
import useResetPasswordViewModal from '../../viewmodels/useResetPasswordViewModal';

const ResetPassword = () => {
  const {states, functions} = useResetPasswordViewModal();
  const {showModal} = states;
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
    />
  );
};

export default ResetPassword;
