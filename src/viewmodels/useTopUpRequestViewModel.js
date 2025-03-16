import {useDispatch, useSelector} from 'react-redux';
import {setModalState} from '../redux/generalSlice';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {post} from '../api';
import endpoints from '../api/endpoints';
import {useState} from 'react';

const useTopUpRequestViewModel = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const {user} = useSelector(state => state.auth);
  const {topupreqModal, topupsuccessModal} = useSelector(
    state => state.general,
  );
  const {apiData, setterForApiData, checkForError, resetStates} =
    useErrorHandlingHook({
      Amount: '',
    });
  const data = [
    {
      id: 1,
      requestId: '47392856103928471056',
      status: 'Unpaid',
      amount: '100,000',
    },
    {
      id: 2,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
    {
      id: 3,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
    {
      id: 4,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
    {
      id: 5,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
    {
      id: 6,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
    {
      id: 7,
      requestId: '47392856103928471056',
      status: 'Paid',
      amount: '520,000',
    },
  ];
  const invoiceNumber = '43827498237';

  const handleTopUpRequest = async () => {
    try {
      let isAllowed = checkForError();
      if (isAllowed) {
        let data = {
          Customer: user?.CUSTCODE,
          Reason: 'For Order',
          Status: '02',
          Amount: apiData?.amount,
        };
        setLoading(true);
        let res = await post(endpoints.topup.createNewTopUp, data);
        if (res?.d) {
          dispatch(setModalState({type: 'topup', show: false}));
          resetStates();
          dispatch(setModalState({type: 'topupsuccessModal', show: true}));
        }
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  const handleCloseModal = type => {
    resetStates();
    dispatch(setModalState({type: type, show: false}));
  };

  return {
    states: {
      data,
      invoiceNumber,
      topupreqModal,
      topupsuccessModal,
      apiData,
      loading,
    },
    functions: {
      handleTopUpRequest,
      handleCloseModal,
      setterForApiData,
    },
  };
};

export default useTopUpRequestViewModel;
