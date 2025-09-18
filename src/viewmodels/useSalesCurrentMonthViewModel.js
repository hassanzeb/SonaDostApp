import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {get} from '../api';
import moment from 'moment';
import {CLIENT} from '../../config';

const useSalesCurrenMonthViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const header = [
    {name: 'Products', key: 'displayName'},
    {name: `${moment().format('MMMM')} Sales`, key: 'monthSales'},
  ];

  useFocusEffect(
    useCallback(() => {
      getCurrentMonthSales();
    }, []),
  );

  const nameMap = {
    SONAP: 'Sona Urea (P)',
    SONAG: 'Sona Urea (G)',
    SONADAP: 'Sona DAP',
    FFCDAP: 'FFC DAP',
    SOP: 'FFC SOP',
    MOP: 'FFC MOP',
    ZINC: 'Sona Zinc',
    BORON: 'Sona Boron',
  };

  const getDisplayName = name => {
    return nameMap[name] || name;
  };

  const transformData = statsObj => {
    const transformedArray = [];
    Object.keys(statsObj).forEach(key => {
      if (key !== 'DEALER' && !key.includes('__metadata')) {
        const match = key.match(/([A-Z]+)(MSALE|YSALE)/);
        if (match) {
          const name = match[1];
          const type = match[2] === 'MSALE' ? 'monthSales' : 'yearSales';
          let item = transformedArray.find(_item => _item.name === name);
          if (!item) {
            item = {
              displayName: getDisplayName(name),
              name,
              monthSales: '0.000',
              yearSales: '0.000',
            };
            transformedArray.push(item);
          }
          item[type] = statsObj[key];
        }
      }
    });

    return transformedArray;
  };

  const returnSum = () => {
    let sum = 0;
    data?.forEach(item => {
      let amount = parseFloat(item?.monthSales);
      sum = sum + amount;
    });
    return sum?.toFixed(2);
  };

  const getCurrentMonthSales = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.sales.profile(user?.CUSTCODE), apiData);
      if (res?.d) {
        setData(transformData(res?.d));
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  return {
    states: {
      header,
      loading,
      data,
    },
    functions: {
      returnSum,
    },
  };
};

export default useSalesCurrenMonthViewModel;
