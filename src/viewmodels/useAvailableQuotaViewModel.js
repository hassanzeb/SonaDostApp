import {useCallback, useState} from 'react';
import {COLORS} from '../theme/colors';
import {useFocusEffect} from '@react-navigation/native';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';

const useAvailableQuotaViewModel = ({route}) => {
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const {dealerInfo} = route.params;

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let totalAllocated = 0;
      let totalAvaiable = 0;
      let apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.getBothDealerAndProdut, apiData);

      if (res?.d?.results?.length > 0) {
        let filteredData = res?.d?.results.filter(
          item => item.Customer === dealerInfo?.Customer,
        );
        const obj = {};
        filteredData?.forEach(quota => {
          totalAllocated += parseFloat(quota?.Allocated || 0);
          totalAvaiable += parseFloat(quota?.Available || 0);
          const materialKey = quota.Material;
          if (!obj[materialKey]) {
            obj[materialKey] = {
              id: materialKey,
              name: quota?.MatDesc,
              allocated: 0,
              remaining: 0,
            };
          }
          obj[materialKey].allocated += parseFloat(quota?.Allocated || '0');
          obj[materialKey].remaining += parseFloat(quota?.Available || '0');
        });
        const products = Object.values(obj);
        setData({
          dealer: {
            name: dealerInfo?.Name,
            id: dealerInfo?.Customer,
          },
          quota: {
            total: totalAllocated,
            available: totalAvaiable,
          },
          products,
        });
      } else {
        setData([]);
      }
    } catch (e) {
      setData([]);
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getQuotaSummary();
    }, []),
  );

  const series = [{value: data?.quota?.total, color: COLORS.view}];
  const seriesAvailable = [
    {
      value: data?.quota?.total - data?.quota?.available ?? 0,
      color: COLORS.appBackground,
    },
    {value: data?.quota?.available ?? 0, color: COLORS.view},
  ];
  return {
    states: {data, series, seriesAvailable, loading},
  };
};

export default useAvailableQuotaViewModel;
