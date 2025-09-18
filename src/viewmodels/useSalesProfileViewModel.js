import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {CLIENT} from '../../config';

const useSalesProfileViewModel = () => {
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);

  const header = [
    {name: 'Products', key: 'displayName'},
    {name: `${moment().format('MMM')} Sales`, key: 'monthSales'},
    {name: `Year ${moment().format('YYYY')}`, key: 'yearSales'},
  ];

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

  const transformData = data => {
    const transformedArray = [];
    Object.keys(data).forEach(key => {
      if (key !== 'DEALER' && !key.includes('__metadata')) {
        const match = key.match(/([A-Z]+)(MSALE|YSALE)/);
        if (match) {
          const name = match[1];
          const type = match[2] === 'MSALE' ? 'monthSales' : 'yearSales';

          let item = transformedArray.find(item => item.name === name);
          if (!item) {
            item = {
              displayName: getDisplayName(name),
              name,
              monthSales: '0.00',
              yearSales: '0.00',
            };
            transformedArray.push(item);
          }
          item[type] = parseFloat(data[key]);
        }
      }
    });

    console.log(transformedArray);

    return transformedArray;
  };

  const getSalesProfile = async () => {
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

  const retrnSalesCountForMonthAndYear = type => {
    let totalMonthSales = 0;
    let totalYearSales = 0;

    data?.forEach(item => {
      let monthlySales = parseFloat(item?.monthSales);
      let yearlySales = parseFloat(item?.yearSales);

      totalMonthSales = totalMonthSales + monthlySales;
      totalYearSales = totalYearSales + yearlySales;
    });
    if (type === 'month') {
      return totalMonthSales;
    }
    return totalYearSales;
  };

  useFocusEffect(
    useCallback(() => {
      getSalesProfile();
    }, []),
  );

  return {
    states: {
      header,
      data,
      loading,
    },
    functions: {
      retrnSalesCountForMonthAndYear,
    },
  };
};

export default useSalesProfileViewModel;
