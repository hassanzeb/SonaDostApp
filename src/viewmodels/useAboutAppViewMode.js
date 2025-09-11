import {useEffect, useState} from 'react';
import DeviceInfo from 'react-native-device-info';
import {useSelector} from 'react-redux';

const useAboutAppViewModel = () => {
  const {deviceId} = useSelector(state => state.auth);
  const [version, setVersion] = useState(null);
  useEffect(() => {
    fetchDeviceVersion();
  }, []);

  const fetchDeviceVersion = async () => {
    const buildVersion = await DeviceInfo.getVersion();
    setVersion(buildVersion);
  };

  return {
    states: {
      deviceId,
      version,
    },
  };
};
export default useAboutAppViewModel;
