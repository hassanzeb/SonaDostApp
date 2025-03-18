import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useResetPasswordViewModal = () => {
  const [showModal, setShowModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigation = useNavigation();
  const onPressReset = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    navigation.navigate('Login');
  };
  const onPressBack = () => navigation.goBack();
  const heading = 'Reset Password';
  const subHeading =
    'Your new password must be unique from those previously used.';
  const urduText =
    'آپ کا نیا پاسورڈ پچھلے استعمال شدہ پاسورڈز سے منفرد ہونا چاہیے۔';
  const buttonText = 'Reset Password';

  const passwordValidationText = [
    'Minimum length of 8 characters, including upper and lower-case letters digits, and punctuation.',
    'Digits, and punctuation (e.g., !@#$%^&*()_+|~-=`{}[]:";\'<>?,./).',
    'Case sensitivity is mandatory.',
  ];

  return {
    states: {
      showModal,
      heading,
      subHeading,
      urduText,
      buttonText,
      passwordValidationText,
    },
    functions: {
      setNewPassword,
      setConfirmPassword,
      onPressReset,
      closeModal,
      onPressBack,
    },
  };
};

export default useResetPasswordViewModal;
