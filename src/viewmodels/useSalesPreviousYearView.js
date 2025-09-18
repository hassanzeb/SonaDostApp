import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {CLIENT} from '../../config';

const useSalesPreviousYearView = () => {
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);

  const header = [
    {name: 'Products', key: 'displayName'},
    {name: 'Year to date', key: 'ytd'},
    {name: `Year ${moment().year() - 1}`, key: 'yearSales'},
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
        const match = key.match(/([A-Z]+)(YSALETODAT|YSALE)/);
        if (match) {
          const name = match[1];
          const type = match[2] === 'YSALETODAT' ? 'ytd' : 'yearSales';

          let item = transformedArray.find(item => item.name === name);
          if (!item) {
            item = {
              displayName: getDisplayName(name),
              name,
              yearSales: '0.00',
              ytd: '0.00',
            };
            transformedArray.push(item);
          }
          item[type] = parseFloat(data[key]) || 0;
        }
      }
    });

    return transformedArray;
  };

  const getSalesProfile = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(
        endpoints.sales.previousYear(user?.CUSTCODE),
        apiData,
      );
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
    let totalYtdSales = 0;
    let totalYearSales = 0;

    data?.forEach(item => {
      let ytdSales = parseFloat(item?.ytd);
      let yearlySales = parseFloat(item?.yearSales);

      totalYtdSales = totalYtdSales + ytdSales;
      totalYearSales = totalYearSales + yearlySales;
    });
    if (type === 'ytd') {
      return typeof totalYtdSales == 'number'
        ? totalYtdSales?.toFixed(2)
        : totalYtdSales;
    }
    return typeof totalYearSales == 'number'
      ? totalYearSales?.toFixed(2)
      : totalYearSales;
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

export default useSalesPreviousYearView;
