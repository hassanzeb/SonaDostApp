import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {formatNumber} from '../utils';
import {CLIENT} from '../../config';

const useAccountBalacnceViewModel = ({route}) => {
  const {type} = route?.params || {};
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const getBalanceDetails = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUST eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.account.balance, apiData);
      if (res?.d?.results?.length > 0) {
        let _res = res?.d?.results
          ?.map(item => ({
            ...item,
            AMOUNT: item?.AMT ? formatNumber(parseFloat(item?.AMT)) : '--',
            FIDATE: item?.FIDATE
              ? moment(item?.FIDATE, 'YYYY-MM-DD').format('DD-MM-YYYY')
              : '--',
          }))
          .filter(
            record => record?.RecordType?.toUpperCase() === type?.toUpperCase(),
          );
        setData(_res);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getBalanceDetails();
    }, []),
  );

  const headers = [
    {key: 'FITYPE', name: 'FI Type'},
    {key: 'FINO', name: 'FI Number'},
    {key: 'FIDATE', name: 'Date'},
    {key: 'AMOUNT', name: 'Amount (Rs)'},
  ];

  const returnBalances = type => {
    let ffcTotal = 0;
    let ffblTotal = 0;
    data?.forEach(item => {
      let amount = parseFloat(item.AMT);
      if (item?.FFBLIND === 'N') {
        ffcTotal += amount;
      } else {
        ffblTotal += amount;
      }
    });
    if (type == 'ffc') {
      return ffcTotal;
    }
    if (type == 'ffbl') {
      return ffblTotal;
    }
    return ffcTotal + ffblTotal;
  };

  return {
    states: {
      headers,
      data,
      dealerName: user?.NAME,
      dealerCode: user?.CUSTCODE,
      loading,
    },
    functions: {
      returnBalances,
    },
  };
};

export default useAccountBalacnceViewModel;
