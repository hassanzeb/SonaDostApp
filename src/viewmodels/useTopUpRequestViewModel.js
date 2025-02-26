import {useDispatch, useSelector} from 'react-redux';
import {setModalState} from '../redux/generalSlice';

const useTopUpRequestViewModel = () => {
  const {topupreqModal, topupsuccessModal} = useSelector(
    state => state.general,
  );
  const dispatch = useDispatch();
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
  const handleTopUpRequest = () => {
    dispatch(setModalState({type: 'topup', show: false}));
    dispatch(setModalState({type: 'success', show: true}));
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
    },
  };
};

export default useTopUpRequestViewModel;
