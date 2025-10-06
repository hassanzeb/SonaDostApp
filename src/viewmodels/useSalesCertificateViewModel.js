/* eslint-disable react-hooks/exhaustive-deps */
import moment from 'moment';
import {useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useDispatch, useSelector} from 'react-redux';
import {InteractionManager, PermissionsAndroid, Platform} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import {showToast} from '../utils';
import FileViewer from 'react-native-file-viewer';
import {useNavigation} from '@react-navigation/native';
import {setErrorModal} from '../redux/generalSlice';

const useSalesCertificateViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const [dates, setDates] = useState({
    fromDateLabel: '',
    toDateLabel: '',
    fromDate: '',
    toDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [callSent, setCallSent] = useState(false);

  const onSelectDate = (key, value) => {
    const formattedLabel = moment(value).format('DD/MM/YYYY');
    const formattedDate = moment(value).format('YYYYMMDD');

    if (key === 'toDate') {
      if (!dates.fromDate) {
        InteractionManager.runAfterInteractions(() => {
          dispatch(
            setErrorModal({show: true, message: 'Please select Start Date'}),
          );
        });
        return;
      }

      const fromDate = moment(dates.fromDate, 'YYYYMMDD');
      const toDate = moment(formattedDate, 'YYYYMMDD');

      if (toDate.isBefore(fromDate)) {
        InteractionManager.runAfterInteractions(() => {
          dispatch(
            setErrorModal({
              show: true,
              message: 'End Date cannot be earlier than Start Date.',
            }),
          );
        });
        return;
      }
    }

    if (key === 'fromDate') {
      if (dates.toDate) {
        const _toDate = moment(dates.toDate, 'YYYYMMDD');
        const _fromDate = moment(formattedDate, 'YYYYMMDD');
        if (_fromDate.isAfter(_toDate)) {
          InteractionManager.runAfterInteractions(() => {
            dispatch(
              setErrorModal({
                show: true,
                message: 'End Date cannot be earlier than Start Date.',
              }),
            );
          });
          return;
        }
      }
    }
    if (file) {
      setFile(null);
      setCallSent(false);
    }
    setDates(prev => ({
      ...prev,
      [`${key}Label`]: formattedLabel,
      [key]: formattedDate,
    }));
  };

  const fetchCertificate = async () => {
    try {
      if (!dates?.fromDate || !dates?.toDate) {
        dispatch(
          setErrorModal({show: true, message: 'Please select date range'}),
        );
        return;
      }
      setLoading(true);
      let apiData = {
        $filter: `Customer eq '000${user?.CUSTCODE}' and DateFrom eq '${dates?.fromDate}' and DateTo eq '${dates?.toDate}'`,
      };
      setCallSent(true);
      const res = await get(endpoints.sales.getAnualSalesCertificate, apiData);

      if (res?.d?.results[0]?.MSG?.toUpperCase() !== 'OK') {
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            dispatch(
              setErrorModal({show: true, message: res?.d?.results[0]?.MSG}),
            );
          }, 100);
        });
        return;
      }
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
      callSent,
    },
    functions: {
      onSelectDate,
      onPressDowload,
      onPressView,
      fetchCertificate,
    },
  };
};
export default useSalesCertificateViewModel;
