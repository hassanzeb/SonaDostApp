/* eslint-disable curly */
import moment from 'moment';
import {useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {PermissionsAndroid, Platform} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import {showToast} from '../utils';
import FileViewer from 'react-native-file-viewer';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {useNavigation} from '@react-navigation/native';
import {InteractionManager} from 'react-native';

const useDealerAcccountStatementViewModel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [selectedYear, setSelectedYear] = useState(null);
  const [file, setFile] = useState(null);
  const [callSent, setCallSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const years = useMemo(() => {
    try {
      const now = new Date();
      if (isNaN(now.getTime())) throw new Error('Invalid Date');
      const currentYear = now.getFullYear();
      const fiscalYearStart = new Date(currentYear, 6, 1);
      const startYear = now >= fiscalYearStart ? currentYear + 1 : currentYear;
      return Array.from({length: 20}, (_, i) => startYear - i);
    } catch (error) {
      return [];
    }
  }, []);

  const [dates, setDates] = useState({
    fromDateLabel: '',
    fromDate: '',
    toDate: '',
    toDateLabel: '',
  });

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

  const fetchStatement = async () => {
    try {
      if (!selectedYear) {
        dispatch(setErrorModal({show: true, message: 'Please select year'}));
        return;
      }
      if (!dates?.fromDate || !dates?.toDate) {
        dispatch(
          setErrorModal({show: true, message: 'Please select date range'}),
        );
        return;
      }
      let apiData = {
        $filter: `FiscalYear eq '${selectedYear}' and Customer eq '000${user?.CUSTCODE}' and DateFrom eq '${dates?.fromDate}' and DateTo eq '${dates?.toDate}'`,
      };
      console.log('api', apiData);
      setCallSent(true);
      setLoading(true);
      const res = await get(endpoints.sales.getDealerAccountStatment, apiData);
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
      screenName: 'Dealer Account Statement PDF',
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
        const filePath = dir + `/DealerAccountStatement.pdf`;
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
  const onSelectYear = data => {
    setDates({fromDate: '', fromDateLabel: '', toDate: '', toDateLabel: ''});
    setFile();
    setSelectedYear(data?.value);
  };

  return {
    states: {
      dates,
      years,
      selectedYear,
      callSent,
      loading,
      file,
    },
    functions: {
      onSelectDate,
      onSelectYear,
      onPressDowload,
      onPressView,
      fetchStatement,
    },
  };
};
export default useDealerAcccountStatementViewModel;
