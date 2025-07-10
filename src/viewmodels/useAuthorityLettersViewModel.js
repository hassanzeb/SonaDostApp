/* eslint-disable react-hooks/exhaustive-deps */
import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {COLORS} from '../theme/colors';

const useAuthorityLettersViewModel = () => {
  const scrollViewRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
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

  const getF1Details = item => [
    {label: 'Authorized Person:', value: item?.PersonName},
    {label: 'Authorized Person CNIC:', value: item?.PersonCnic},
    {label: 'Vehicle Number:', value: item?.Vehicleno},
    {label: 'Uplift Quantity:', value: item?.UpliftQty ?? '--'},
    {label: 'Sale Order Quantity:', value: item?.SoQuantity ?? '--'},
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
      scrollViewRef,
    },
    functions: {
      scrollToTop,
      getF1Details,
      toggleAccordion,
      onPressView,
      onPressDownload,
    },
  };
};

export default useAuthorityLettersViewModel;
