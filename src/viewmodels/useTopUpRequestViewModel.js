import {useDispatch, useSelector} from 'react-redux';
import {setModalState} from '../redux/generalSlice';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {post} from '../api';
import endpoints from '../api/endpoints';

const useTopUpRequestViewModel = () => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const {topupreqModal, topupsuccessModal} = useSelector(
    state => state.general,
  );
  const {apiData, setterForApiData, checkForError} = useErrorHandlingHook({
    Amount: '',
    Customer: user?.CUSTCODE,
    Reason: '',
    Description: '',
    Status: '02',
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
      let ada=checkForError()
      console.log(ada)
    } catch (e) {
      dispatch(setModalState({type: 'topup', show: false}));
    }
  };
  const handleCloseModal = type => {
    dispatch(setModalState({type: type, show: false}));
  };

  return {
    states: {
      data,
      invoiceNumber,
      topupreqModal,
      topupsuccessModal,
    },
    functions: {
      handleTopUpRequest,
      handleCloseModal,
      setterForApiData,
    },
  };
};

export default useTopUpRequestViewModel;
