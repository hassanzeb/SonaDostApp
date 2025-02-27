import {useState} from 'react';

const useSignupViewModel = () => {
  const [payload, setPayload] = useState({});
  const handleSubmit = () => {};
  return {
    states: {
      payload,
    },
    functions: {
      setPayload,
      handleSubmit,
    },
  };
};

export default useSignupViewModel;
