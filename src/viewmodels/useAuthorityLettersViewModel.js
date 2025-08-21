/* eslint-disable react-hooks/exhaustive-deps */
import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useEffect, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {COLORS} from '../theme/colors';
import {cleanNumber, showToast, universalSearch} from '../utils';
import {Platform, PermissionsAndroid} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';

const useAuthorityLettersViewModel = ({navigation}) => {
  const scrollViewRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);
  const [pdfLoading, setPdfLoading] = useState([]);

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
              'MobileNumber',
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

  const getF1Details = item =>
    [
      {label: 'Authority Id:', value: item?.AuthorityId},
      {label: 'Authorized Person:', value: item?.PersonName},
      {label: 'Authorized Person CNIC:', value: item?.PersonCnic},
      item?.MobileNumber && {
        label: 'Authorized Person Mobile No:',
        value: item?.MobileNumber,
      },
      item?.Vehicleno && {label: 'Vehicle Number:', value: item?.Vehicleno},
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
            ? 'Invoiced'
            : 'Pending',
      },
    ].filter(Boolean);

  useFocusEffect(
    useCallback(() => {
      fetchAuthorityLetters();
    }, []),
  );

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

  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };

  const onPressViewAndDownload = async (authorityId, type = 'view') => {
    try {
      let apiData = {
        $filter: `AuthorityId eq '${authorityId}'`,
        $format: 'json',
      };
      setPdfLoading(true);
      const res = await get(endpoints.authority.getPdf, apiData);
      if (res?.d?.results?.length > 0) {
        if (type === 'view') {
          navigation.navigate('Pdf', {
            data: res?.d?.results[0]?.Filebase,
            screenName: 'Authority Letter PDF',
          });
        } else {
          onPressDownload(res?.d?.results[0]?.Filebase, authorityId);
        }
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setPdfLoading(false);
    }
  };
  const onPressDownload = async (pdfData, authorityId) => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (permissionGranted) {
        const dir =
          Platform.OS === 'android'
            ? RNFetchBlob.fs.dirs.DownloadDir
            : RNFetchBlob.fs.dirs.DocumentDir;
        const filePath = dir + `/AuthorityLetter-${authorityId}.pdf`;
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
  return {
    states: {
      data,
      loading,
      search,
      filterData,
      pdfLoading,
      scrollViewRef,
    },
    functions: {
      scrollToTop,
      scrollToEnd,
      getF1Details,
      toggleAccordion,
      onPressViewAndDownload,
      setSearch,
    },
  };
};

export default useAuthorityLettersViewModel;
