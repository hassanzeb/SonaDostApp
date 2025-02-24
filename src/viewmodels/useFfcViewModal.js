import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import { useFocusEffect } from '@react-navigation/native';



const useFfcViewModel = () => {
  const [tab, setTab] = useState('ffc');
  const [apiData, setApiData] = useState();
  const [loading, setloading] = useState(true)

  const getTaxData = async () => {
    try {
      let api_data = {
          'sap-client': '500',
          filter: `COMP eq 'FFC'`,
          format: 'json',
      }
      const res = await get(endpoints?.tec?.getTaxData );
      if (res?.d?.results) {
        const formattedData = res.d.results.map((item, index) => ({
          id: index + 1,
          validity: item.VALID,
          url: item.LINK,
        }));
        setApiData(formattedData);
      }
    } catch (error) {
      console.error('Error fetching tax data:', error);
    }finally{
      setloading(false)
    }
  };

  const toggleTab = id => {
    console.log(id);
    setTab(id);
  };

   useFocusEffect(
      useCallback(() => {
        getTaxData();
      }, []),
    );
  return {
    states: {
      data: apiData,
      tab,
      loading
    },
    functions: {
      toggleTab,
    },
  };
};

export default useFfcViewModel;