import {useState} from 'react';

const useErrorHandlingHook = data => {
  const [apiData, setApiData] = useState(data);
  const setterForApiData = (key, value) => {
    if (value == '') {
      setApiData({
        ...apiData,
        [key]: value,
        [`error_${key}`]: `${key} is required`,
      });
    } else {
      setApiData({
        ...apiData,
        [key]: value,
        [`error_${key}`]: '',
      });
    }
  };

  const resetStates = () => {
    let temp = {...apiData};
    for (let keys in temp) {
      if (keys?.startsWith('error_')) {
        delete temp[keys];
      } else {
        temp[keys] = '';
      }
    }
    setApiData(temp);
  };

  const checkForError = () => {
    let isAllowedForProceeding = true;
    for (let keys in apiData) {
      if (!keys.startsWith('error_')) {
        if (
          apiData[keys] == null ||
          apiData[keys] == undefined ||
          apiData[keys] == ''
        ) {
          setApiData({
            ...apiData,
            [`error_${keys}`]: `${keys} is required`,
          });
          isAllowedForProceeding = false;
        }
      }
    }

    return isAllowedForProceeding;
  };

  return {
    apiData,
    setterForApiData,
    checkForError,
    resetStates,
  };
};
export default useErrorHandlingHook;
