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
  return {
    states: {showModal},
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
