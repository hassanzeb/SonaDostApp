import React from 'react';
import ResetPasswordView from '../../views/ResetPasswordView';
import useResetPasswordViewModal from '../../viewmodels/useResetPasswordViewModal';

const ResetPassword = ({navigation, route}) => {
  const {states, functions} = useResetPasswordViewModal({navigation, route});
  const {
    showModal,
    buttonText,
    heading,
    passwordValidationText,
    subHeading,
    urduText,
    data,
    loading,
  } = states;
  const {
    setNewPassword,
    setConfirmPassword,
    onPressReset,
    closeModal,
    onPressBack,
    setterForApiData,
    validatePassword,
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
      setterForApiData={setterForApiData}
      data={data}
      loading={loading}
      validatePassword={validatePassword}
    />
  );
};

export default ResetPassword;
