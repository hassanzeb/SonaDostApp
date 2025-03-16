import {useEffect, useState} from 'react';

const useErrorHandlingHook = (data) => {
  const [apiData, setApiData] = useState(data);

  const setterForApiData = (key, value) =>
    setApiData({...apiData, [key]: value});

  const checkForError = () => {
    let isAllowedForProceeding = true;
    for (let keys in apiData) {
        console.log(apiData[keys]=='',apiData[keys]=='')
      if (
        apiData[keys] == null ||
        apiData[keys] == undefined ||
        apiData[keys] == ''
      ) {
        setApiData({
          ...apiData,
          [apiData[`error_${keys}`]]: `${apiData[keys]} is required`,
        });
        isAllowedForProceeding = false;
      }
    }
    return isAllowedForProceeding;
  };

  return {
    apiData,
    setterForApiData,
    checkForError,
  };
};
export default useErrorHandlingHook;
