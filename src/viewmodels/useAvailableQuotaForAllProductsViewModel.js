/* eslint-disable no-unused-vars */
import {useCallback, useState} from 'react';
import {COLORS} from '../theme/colors';
import {useFocusEffect} from '@react-navigation/native';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';

const useAvailableQuotaForAllProductsViewModel = ({route}) => {
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pieData, setPieData] = useState([]);
  const {data: _data} = route.params;

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let totalAllocated = 0;
      let totalAvailable = 0;
      let totalConsumed = 0;
      const apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.getBothDealerAndProdut, apiData);

      if (res?.d?.results?.length > 0) {
        const filteredData = res.d.results.filter(
          item => item?.Customer === _data?.Customer,
        );
        const materialsMap = {};
        filteredData.forEach(quota => {
          const allocated = parseFloat(quota?.Allocated) || 0;
          const available = parseFloat(quota?.Available) || 0;
          const consumed = parseFloat(quota?.Consumed) || 0;
          totalAllocated += allocated;
          totalAvailable += available;
          totalConsumed += consumed;
          const materialKey = quota.Material;
          if (!materialsMap[materialKey]) {
            materialsMap[materialKey] = {
              id: materialKey,
              name: quota?.MatDesc || '',
              Allocated: 0,
              Available: 0,
              Consumed: 0,
            };
          }
          materialsMap[materialKey].Allocated += allocated;
          materialsMap[materialKey].Available += available;
          materialsMap[materialKey].Consumed += consumed;
        });
        const products = Object.values(materialsMap);
        setData({
          Customer: _data?.Customer,
          CustomerName: _data?.Name,
          Products: products,
          totalAllocated: _data?.Allocated,
        });
        setPieData([
          {
            value: totalAvailable,
            text:
              totalAvailable > 0 ? `${totalAvailable?.toFixed(2)}MT` : 'N/A',
            color: COLORS.barBalanced,
          },
          {
            value: totalConsumed,
            text:
              totalConsumed > 0 ? `${totalConsumed?.toFixed('2')}MT` : 'N/A',
            color: COLORS.barConsumed,
          },
        ]);
      } else {
        setData([]);
        setPieData([]);
      }
    } catch (e) {
      console.log('Error', e);
      setData([]);
      setPieData([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getQuotaSummary();
    }, []),
  );

  return {
    states: {
      data,

      pieData,
      loading,
    },
  };
};

export default useAvailableQuotaForAllProductsViewModel;
