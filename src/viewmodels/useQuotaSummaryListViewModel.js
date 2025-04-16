import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useQuotaSummaryListViewModel = ({route}) => {
  const {user} = useSelector(state => state.auth);
  const {productType} = route.params;
  const [isLoading, setLoading] = useState(false);
  const [quotaData, setQuotaData] = useState([]);
  const headers = [
    {name: 'Dealer Name', key: 'dealer'},
    {name: 'Products', key: 'product'},
    {name: 'Total Balance', key: 'balance'},
  ];

  useFocusEffect(
    useCallback(() => {
      getQoutaData();
    }, []),
  );

  const getQoutaData = async () => {
    try {
      let apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.quota.getBothDealerAndProdut, apiData);
      if (res?.d?.results?.length > 0) {
        let data = res.d.results
          ?.filter(item => item?.Material === productType)
          .map((qouta, index) => ({
            id: index,
            dealer: qouta?.CustomerName,
            product: qouta?.MatDesc,
            balance: qouta?.Available,
          }));
        setQuotaData(data);
      } else {
        console.log(res);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    states: {
      headers,
      quotaData,
      isLoading,
    },
  };
};

export default useQuotaSummaryListViewModel;
