import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {useFocusEffect} from '@react-navigation/native';
import {Linking} from 'react-native';
import {CLIENT} from '../../config';

const useFfcViewModel = () => {
  const [tab, setTab] = useState('ffc');
  const [data, setData] = useState([]);
  const [loading, setloading] = useState(false);

  const getTaxData = async () => {
    try {
      let apiData = {
        'sap-client': CLIENT,
        $filter: `COMP eq '${tab == 'ffc' ? 'FFC' : 'FFBL'}'`,
        $format: 'json',
      };
      setloading(true);
      const res = await get(endpoints.tec.getTaxData, apiData);
      if (res?.d?.results) {
        setData(res?.d?.results);
      }
    } catch (error) {
      console.error('Error fetching tax data:', error);
    } finally {
      setloading(false);
    }
  };

  const onPressOpenLink = url => {
    Linking.openURL(url);
  };

  const toggleTab = id => {
    setTab(id);
    setData([]);
  };

  useFocusEffect(
    useCallback(() => {
      getTaxData();
    }, [tab]),
  );
  return {
    states: {
      data,
      tab,
      loading,
    },
    functions: {
      toggleTab,
      onPressOpenLink,
    },
  };
};

export default useFfcViewModel;
