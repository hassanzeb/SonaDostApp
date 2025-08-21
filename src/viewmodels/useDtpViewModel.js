import {useCallback, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';
import {CLIENT} from '../../config';

const useDtpViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const scrollViewRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      getDtpWithTaxPrice();
    }, []),
  );

  const getDtpWithTaxPrice = async () => {
    let apiDataForTax = {
      'sap-client': CLIENT,
      $format: 'json',
    };
    let apiDataForDtp = {
      'sap-client': CLIENT,
      $filter: `SDIST eq '${user?.SDIST}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await Promise.all([
        get(endpoints.dtp.getTax(user?.CUSTCODE), apiDataForTax),
        get(endpoints.dtp.getDtp, apiDataForDtp),
      ]);
      if (res[1]?.d?.results?.length > 0) {
        let _res = res[1]?.d?.results?.map(item => {
          let parsedValue = parseFloat(item?.DTP);
          let parsedTax = parseFloat(res[0]?.d?.TAXRATE);
          let finalDtp = parsedValue + (parsedValue * parsedTax) / 100;
          item.DTP = finalDtp;
          return item;
        });
        setData(_res);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  const getF1Details = item => [
    {
      label: 'Effective Date:',
      value: item?.FROMDATE
        ? moment(item?.FROMDATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {label: 'Price Per Bag:', value: item?.DTP ?? '--'},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };
  const scrollToEnd = () => {
    if (scrollViewRef?.current && data?.length > 0) {
      scrollViewRef?.current?.scrollToEnd({animated: true});
    }
  };

  return {
    states: {
      data,
      loading,
      scrollViewRef,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useDtpViewModel;
