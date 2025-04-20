import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useSalesOrderRequestViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [remarksDetails, setRemarksDetails] = useState('');
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [data, setData] = useState([]);
  const tabs = ['Pending', 'Approved', 'Rejected'];
  const getSalesOrderRequests = async tab => {
    try {
      let apiData = {
        $filter: `Customer eq '${user?.CUSTCODE}' and Status eq '${
          tab === 'Pending' ? '01' : tab === 'Approved' ? '02' : '03'
        }'`,
        $format: 'json',
      };
      setLoading(true);
      let res = await get(endpoints.sales.getSalesOrderRequest, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getSalesOrderRequests('Pending');
      return () => {
        setData([]);
        setSelectedStatus('Pending');
      };
    }, []),
  );

  const onSelectTab = tab => {
    setData([]);
    setSelectedStatus(tab);
    getSalesOrderRequests(tab);
  };
  const onPressOrderNow = item => navigation.navigate('OrderSummary', item);
  const onPressRemarks = item => {
    setRemarksDetails(item?.Remarks);
    setShowRemarksModal(true);
  };
  const handleCloseModal = () => setShowRemarksModal(false);

  return {
    states: {
      data,
      selectedStatus,
      showRemarksModal,
      remarksDetails,
      loading,
      tabs,
    },
    functions: {
      onPressOrderNow,
      onSelectTab,
      onPressRemarks,
      handleCloseModal,
    },
  };
};

export default useSalesOrderRequestViewModel;
