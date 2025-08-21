import {useCallback, useRef, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {Linking, PermissionsAndroid, Platform} from 'react-native';
import {CLIENT} from '../../config';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import {showToast} from '../utils';

const useOrderReportViewMdodel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const scrollViewRef = useRef(null);

  const getSalesOrders = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getSaleOrderReport, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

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
        if (Platform.OS == 'android') {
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

  const onPressViewSaleOrderReport = () => {
    Linking.openURL(
      `https://ffcportal.ffc.com.pk:8881/opendocumentnew/ordersreport.jsp?dealer=${user?.CUSTCODE}41c19b9a34371b8d`,
    );
  };

  useFocusEffect(
    useCallback(() => {
      getSalesOrders();
    }, []),
  );

  const getF1Details = item => [
    {label: 'Order Number:', value: item?.ORDERNO ?? '--'},
    {
      label: 'Date:',
      value: item.CDATE
        ? moment(item?.CDATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {label: 'Product:', value: item?.PROD ?? '--'},
    {label: 'Quantity:', value: item?.QTY ?? '--'},
    {label: 'Plant - Warehouse:', value: item?.NAME ?? '--'},
  ];
  const toggleAccordion = index => {
    let temp = [...data];
    temp[index].isOpen = !temp[index].isOpen;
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
      pdfLoading,
      scrollViewRef,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      onPressViewSaleOrderReport,
      onPressViewAndDownload,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useOrderReportViewMdodel;
