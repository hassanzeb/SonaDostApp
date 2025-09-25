import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import moment from 'moment';
import {InteractionManager, PermissionsAndroid, Platform} from 'react-native';
import XLSX from 'xlsx';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import {showToast} from '../utils';

const useSalesAnalysisViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [dates, setDates] = useState({
    fromDateLabel: '',
    toDateLabel: '',
    fromDate: '',
    toDate: '',
  });
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [callSent, setCallSent] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await get(endpoints.products.getList);
      if (res?.d?.results?.length > 0) {
        setProducts(
          res?.d?.results?.map(record => ({
            ...record,
            label: record?.Description,
            value: record?.Material,
          })),
        );
      } else {
        setProducts([]);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
    }
  };
  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, []),
  );

  const onSelectProduct = item => {
    const isExist = selectedProducts?.some(
      product => product?.value === item?.value,
    );
    if (isExist) {
      dispatch(
        setErrorModal({show: true, message: 'Product already selected'}),
      );
      return;
    }
    setSelectedProducts(prev => [...prev, item]);
  };

  const fetchReport = async () => {
    try {
      if (!dates?.fromDate || !dates?.toDate) {
        dispatch(
          setErrorModal({show: true, message: 'Please select date range'}),
        );
        return;
      }
      const customerCode = `000${user?.CUSTCODE}`;
      let materialFilter = '';
      if (selectedProducts.length === 1) {
        materialFilter = ` and MaterialFrom eq '${selectedProducts[0]?.value}'`;
      } else if (selectedProducts.length > 1) {
        const materials = selectedProducts
          .map(p => `MaterialFrom eq '${p?.value}'`)
          .join(' or ');
        materialFilter = ` and (${materials})`;
      }
      const filterString = `DateFrom eq '${dates?.fromDate}' and DateTo eq '${dates?.toDate}'${materialFilter} and Customer eq '${customerCode}'`;
      const apiData = {
        $filter: filterString,
      };
      setLoading(true);
      setCallSent(true);
      const res = await get(endpoints.sales.getSalesAnalysisReport, apiData);
      setData(res?.d?.results);
    } catch (e) {
      console.log('Err', e);
    } finally {
      setLoading(false);
    }
  };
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
    if (data?.length > 0) {
      setData([]);
      setCallSent(false);
    }
    setDates(prev => ({
      ...prev,
      [`${key}Label`]: formattedLabel,
      [key]: formattedDate,
    }));
  };

  const onPressRemove = index => {
    let temp = [...selectedProducts];
    temp.splice(index, 1);
    setSelectedProducts(temp);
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

  const onPressFileDownload = async () => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (!permissionGranted) {
        return;
      }
      let temp = JSON.parse(JSON.stringify(data));
      temp.forEach(record => {
        delete record.__metadata;
      });
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(temp);
      XLSX.utils.book_append_sheet(wb, ws, 'SalesAnalysisReport');
      const wbout = XLSX.write(wb, {type: 'binary', bookType: 'xlsx'});
      const path =
        Platform.OS === 'android'
          ? `${RNFS.DownloadDirectoryPath}/SalesAnalysisReport.xlsx`
          : `${RNFS.DocumentDirectoryPath}/SalesAnalysisReport.xlsx`;
      await RNFS.writeFile(path, wbout, 'ascii');
      if (Platform.OS === 'android') {
        await RNFS.scanFile(path);
      }
      showToast({message: 'Downloaded successfully', type: 'success'});
      await FileViewer.open(path, {
        showOpenWithDialog: true,
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
    } catch (e) {
      console.log('Download error:', e);
    }
  };

  return {
    states: {
      loading,
      data,
      products,
      selectedProducts,
      dates,
      callSent,
    },
    functions: {
      onSelectProduct,
      onPressRemove,
      onSelectDate,
      fetchReport,
      onPressFileDownload,
    },
  };
};
export default useSalesAnalysisViewModel;
