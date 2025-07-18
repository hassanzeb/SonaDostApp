import {useSelector} from 'react-redux';

const useAboutAppViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  return {
    states: {
      deviceId,
    },
  };
};
export default useAboutAppViewModel;
