/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {PermissionsAndroid, Platform} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import {showToast, universalSearch} from '../utils';
import {setErrorModal} from '../redux/generalSlice';

const useRequestHistoryViewModel = () => {
  const dispatch = useDispatch();
  const thirtyDaysBack = useMemo(() => {
    return moment().subtract(30, 'days').startOf('day');
  }, []);
  const scrollViewRef = useRef(null);
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [search, setSearch] = useState(null);
  const [selectedDate, setSelectedDate] = useState({
    fromDateLabel: thirtyDaysBack.format('DD/MM/YYYY'),
    toDateLabel: moment().format('DD/MM/YYYY'),
    fromDate: thirtyDaysBack.format('YYYYMMDD'),
    toDate: moment().format('YYYYMMDD'),
  });

  const getRequestHistory = async (fromDate, toDate) => {
    let apiData = {
      $filter:
        user?.type === 'SALES'
          ? `SalesGroup eq '${user?.SalesGroup}'`
          : `Customer eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    if (fromDate && toDate) {
      setSearch(null);
      apiData.$filter = `${apiData?.$filter} and DateFrom eq '${fromDate}' and DateTo eq '${toDate}'`;
    }
    try {
      setLoading(true);
      const res = await get(endpoints.order.getOrderJourney, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      } else {
        setData([]);
      }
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
            ['SO', 'SOReq', 'Customer', 'SalesGroup', 'CustomerDesc'],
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

  const onPressDowload = async (pdfData, orderNumber) => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (permissionGranted) {
        const dir =
          Platform.OS === 'android'
            ? RNFetchBlob.fs.dirs.DownloadDir
            : RNFetchBlob.fs.dirs.DocumentDir;
        const filePath = dir + `/SalesOrder-${orderNumber}.pdf`;
        await RNFetchBlob.fs.writeFile(filePath, pdfData, 'base64');
        if (Platform.OS === 'android') {
          await RNFS.scanFile(filePath)
            .then(() => console.log('Media scan complete'))
            .catch(err => console.log('Media scan failed', err));
        }
        await FileViewer.open(filePath);
        if (Platform.OS === 'android') {
          showToast({message: 'Downloaded', type: 'success'});
        }
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  const requestStoragePermission = async () => {
    try {
      if (Platform.OS == 'android' && Platform.Version < 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission',
            message: 'App needs access to storage to save PDF file.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } else {
        return true;
      }
    } catch (err) {
      return false;
    }
  };

  const onPressViewAndDownload = async (orderNumber, type = 'view') => {
    try {
      let apiData = {
        $filter: `SO eq '${orderNumber}'`,
        $format: 'json',
      };
      setPdfLoading(true);
      const res = await get(endpoints.sales.getPdf, apiData);
      if (res?.d?.results?.length > 0) {
        if (type === 'view') {
          navigation.navigate('Pdf', {
            data: res?.d?.results[0]?.Filebase,
            screenName: 'Sale Order PDF',
          });
        } else {
          onPressDowload(res?.d?.results[0]?.Filebase, orderNumber);
        }
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setPdfLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getRequestHistory(selectedDate?.fromDate, selectedDate?.toDate);
    }, [selectedDate?.fromDate, selectedDate?.toDate]),
  );

  const getF1Details = item =>
    [
      {label: 'SO Request:', value: item?.SOReq ? item?.SOReq : '--'},
      {label: 'SO Number:', value: item?.SO ? item?.SO : '--'},
      {
        label: 'SO Request Creation Date:',
        value:
          item?.Createdon && item?.Createdon !== '0000-00-00'
            ? moment(item?.Createdon).format('DD/MM/YYYY')
            : '--',
      },

      {
        label: 'SO Request Approval Date:',
        value: item?.Approvedon
          ? moment(item?.Approvedon).format('DD/MM/YYYY')
          : '--',
      },

      {
        label: 'SO Creation Date:',
        value: item?.SOCreatedon
          ? moment(item?.SOCreatedon).format('DD/MM/YYYY')
          : '--',
      },
      user?.type === 'SALES' && {
        label: 'Dealer',
        value: item?.Customer ? item?.Customer : '--',
      },
      {
        label: 'Sales Group:',
        value: item?.SalesGroup ? item?.SalesGroup : '--',
      },
    ].filter(Boolean);
  const toggleAccordion = index => {
    let temp = [...data];
    temp[index].isOpen = !temp[index].isOpen;
    setData(temp);
  };

  const onSelectDate = (key, value) => {
    const formattedLabel = moment(value).format('DD/MM/YYYY');
    const formattedDate = moment(value).format('YYYYMMDD');
    if (key === 'toDate') {
      if (!selectedDate.fromDate) {
        dispatch(
          setErrorModal({show: true, message: 'Please select Start Date'}),
        );
        return;
      }
      const fromDate = moment(selectedDate.fromDate, 'YYYYMMDD');
      const toDate = moment(formattedDate, 'YYYYMMDD');

      if (toDate.isBefore(fromDate)) {
        dispatch(
          setErrorModal({
            show: true,
            message: 'End Date cannot be earlier than Start Date.',
          }),
        );
        return;
      }
    }
    if (key === 'fromDate') {
      if (selectedDate.toDate) {
        const _toDate = moment(selectedDate.toDate, 'YYYYMMDD');
        const _fromDate = moment(formattedDate, 'YYYYMMDD');
        if (_fromDate.isAfter(_toDate)) {
          dispatch(
            setErrorModal({
              show: true,
              message: 'End Date cannot be earlier than Start Date.',
            }),
          );
          return;
        }
      }
    }
    setSelectedDate({
      ...selectedDate,
      [`${key}Label`]: formattedLabel,
      [key]: formattedDate,
    });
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
      pdfLoading,
      selectedDate,
      search,
      filterData,
      scrollViewRef,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      onPressViewAndDownload,
      onSelectDate,
      setSearch,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useRequestHistoryViewModel;
