import {useCallback, useState} from 'react';
import {Linking} from 'react-native';
import {CLIENT} from '../../config';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const useContactOfficerViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchContactDetails = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.contact.details(user?.SDIST), apiData);
      if (res?.d) {
        setData([
          {
            title: 'Head of Sale District',
            name: res?.d?.SONAME,
            cell: res?.d?.SOCELL,
            email: res?.d?.DISTEMAIL,
          },
          {
            title: 'Agri Services Officer',
            name: res?.d?.ASONAME,
            cell: res?.d?.ASOCELL,
            email: res?.d?.ATOEMAIL,
          },
        ]);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      fetchContactDetails();
    }, []),
  );

  const onPressItem = (type, value) => {
    let url;
    if (type == 'call') {
      url = `tel:${value}`;
    }
    if (type == 'sms') {
      url = `sms:${value}`;
    }
    if (type == 'mail') {
      url = `mailto:${value}`;
    }
    Linking.openURL(url).catch(err => console.error('Error', err));
  };

  return {
    states: {
      data,
      loading,
    },
    functions: {
      onPressItem,
    },
  };
};

export default useContactOfficerViewModel;
