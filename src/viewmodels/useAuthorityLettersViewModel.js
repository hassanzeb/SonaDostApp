/* eslint-disable react-hooks/exhaustive-deps */
import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useEffect, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {COLORS} from '../theme/colors';
import {cleanNumber, universalSearch} from '../utils';

const useAuthorityLettersViewModel = () => {
  const scrollViewRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);

  const {user} = useSelector(state => state.auth);

  const fetchAuthorityLetters = async () => {
    let apiData = {
      $filter: `Customer eq '${user?.CUSTCODE}'`,
    };
    try {
      setLoading(true);
      const res = await get(endpoints.authority.getRequests, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
        return;
      }
      setData([]);
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (search !== null) {
      setLoading(true);
      const delayDebounceFn = setTimeout(() => {
        if (search === '') {
          setFilterData([]);
        } else {
          let searchData = universalSearch(
            search,
            [
              'AuthorityId',
              'SalesDocument',
              'PersonName',
              'PersonCnic',
              'Product_Desc',
              'Vehicleno',
            ],
            data,
          );
          setFilterData(searchData);
        }
        setLoading(false);
      }, 1000);
      return () => {
        clearTimeout(delayDebounceFn);
      };
    }
  }, [search]);

  const getF1Details = item => [
    {label: 'Authority Id:', value: item?.AuthorityId},
    {label: 'Authorized Person:', value: item?.PersonName},
    {label: 'Authorized Person CNIC:', value: item?.PersonCnic},
    {label: 'Vehicle Number:', value: item?.Vehicleno},
    {
      label: 'Uplift Quantity (Bags):',
      value: item?.UpliftQty ? cleanNumber(item?.UpliftQty) : '--',
    },
    {
      label: 'Sale Order Quantity (Bags):',
      value: item?.SoQuantity ? cleanNumber(item?.SoQuantity) : '--',
    },
    {label: 'Product:', value: item?.Product_Desc},
    {
      label: 'Approval Status:',
      isHighlighted: true,
      color:
        item?.CancellationFlag === 'X'
          ? COLORS.rejected
          : item?.BillDoc
          ? COLORS.green
          : COLORS.gradientButton[0],
      value:
        item?.CancellationFlag === 'X'
          ? 'Cancelled'
          : item?.BillDoc
          ? 'Approved'
          : 'Pending',
    },
  ];

  useFocusEffect(
    useCallback(() => {
      fetchAuthorityLetters();
    }, []),
  );

  const onPressView = () => {};
  const onPressDownload = () => {};

  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };

  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };
  return {
    states: {
      data,
      loading,
      search,
      filterData,
      scrollViewRef,
    },
    functions: {
      scrollToTop,
      getF1Details,
      toggleAccordion,
      onPressView,
      onPressDownload,
      setSearch,
    },
  };
};

export default useAuthorityLettersViewModel;
