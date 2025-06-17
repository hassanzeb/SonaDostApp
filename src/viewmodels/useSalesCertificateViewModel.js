/* eslint-disable react-hooks/exhaustive-deps */
import moment from 'moment';
import {useEffect, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {PermissionsAndroid, Platform} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import {showToast} from '../utils';
import FileViewer from 'react-native-file-viewer';
import {useNavigation} from '@react-navigation/native';

const useSalesCertificateViewModel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const [dates, setDates] = useState({fromDate: '', toDate: ''});
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const onSelectDate = (key, value) => {
    setDates({...dates, [key]: moment(value).format('DD/MM/YYYY')});
  };

  useEffect(() => {
    if (dates?.fromDate && dates?.toDate) {
      fetchCertificate();
    }
  }, [dates?.fromDate, dates?.toDate]);

  const fetchCertificate = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `Customer eq '000${user?.CUSTCODE}' and DateFrom eq '${moment(
          dates?.fromDate,
          'DD/MM/YYYY',
        ).format('YYYYMMDD')}' and DateTo eq '${moment(
          dates?.toDate,
          'DD/MM/YYYY',
        ).format('YYYYMMDD')}'`,
      };
      const res = await get(endpoints.sales.getAnualSalesCertificate, apiData);
      setFile(res?.d?.results[0]?.Filebase);
    } catch (e) {
      console.log('Err', e);
    } finally {
      setLoading(false);
    }
  };

  const onPressView = () => {
    navigation.navigate('Pdf', {
      data: file,
      screenName: 'Annual Sales Certificate PDF',
    });
  };

  const requestStoragePermission = async () => {
    try {
      if (Platform.OS === 'android' && Platform.Version < 33) {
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

  const onPressDowload = async () => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (permissionGranted) {
        const dir =
          Platform.OS === 'android'
            ? RNFetchBlob.fs.dirs.DownloadDir
            : RNFetchBlob.fs.dirs.DocumentDir;
        const filePath = dir + `/AnnualSalesCertificate.pdf`;
        await RNFetchBlob.fs.writeFile(filePath, file, 'base64');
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

  return {
    states: {
      dates,
      loading,
      file,
    },
    functions: {
      onSelectDate,
      onPressDowload,
      onPressView,
    },
  };
};
export default useSalesCertificateViewModel;
