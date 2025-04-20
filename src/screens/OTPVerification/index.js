import React from 'react';
import OTPVerificationView from '../../views/OTPVerificationView';
import useOTPVerifcationViewModal from '../../viewmodels/useOTPVerificationViewModal';

const OTPVerification = ({route}) => {
  const {states, functions} = useOTPVerifcationViewModal({route});
  const {code, resendLoading, loading, countdownId, disableReset} = states;
  const {
    onPressResend,
    onPressVerify,
    onFillCode,
    onPressBack,
    onComppleteTime,
  } = functions;
  return (
    <OTPVerificationView
      onPressResend={onPressResend}
      onPressVerify={onPressVerify}
      onFillCode={onFillCode}
      code={code}
      loading={loading}
      resendLoading={resendLoading}
      countdownId={countdownId}
      onPressBack={onPressBack}
      onCompleteTime={onComppleteTime}
      disableReset={disableReset}
    />
  );
};

export default OTPVerification;
