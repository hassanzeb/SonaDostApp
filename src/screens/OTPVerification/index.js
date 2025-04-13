import React from 'react';
import OTPVerificationView from '../../views/OTPVerificationView';
import useOTPVerifcationViewModal from '../../viewmodels/useOTPVerificationViewModal';

const OTPVerification = ({route}) => {
  const {states, functions} = useOTPVerifcationViewModal({route});
  const {code, resendLoading, loading} = states;
  const {onPressResend, onPressVerify, onFillCode, onPressBack} = functions;
  return (
    <OTPVerificationView
      onPressResend={onPressResend}
      onPressVerify={onPressVerify}
      onFillCode={onFillCode}
      code={code}
      loading={loading}
      resendLoading={resendLoading}
      onPressBack={onPressBack}
    />
  );
};

export default OTPVerification;
