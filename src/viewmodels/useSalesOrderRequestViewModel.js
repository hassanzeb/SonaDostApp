import {useState} from 'react';

const useSalesOrderRequestViewModel = ({navigation}) => {
  const [remarksDetails, setRemarksDetails] = useState('');
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const data = [
    {
      id: 1,
      requestId: '47392856103928471056',
      status: 'Approved',
      amount: '100,000.5',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 2,
      requestId: '47392856103928471056',
      status: 'Approved',
      amount: '1,520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 3,
      requestId: '47392856103928471056',
      status: 'Approved',
      amount: '520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 4,
      requestId: '47392856103928471056',
      status: 'Pending',
      amount: '520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 5,
      requestId: '47392856103928471056',
      status: 'Pending',
      amount: '520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 6,
      requestId: '47392856103928471056',
      status: 'Rejected',
      amount: '520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
    {
      id: 7,
      requestId: '47392856103928471056',
      status: 'Rejected',
      amount: '520,000',
      product: 'Sona Urea',
      remarks: {text: 'This is a test remarks', date: '2 days ago'},
    },
  ];
  const filteredData = data.filter(item => item.status === selectedStatus);
  const onPressOrderNow = () => navigation.navigate('OrderSummary');
  const onPressRemarks = index => {
    setRemarksDetails(filteredData[index]?.remarks);
    setShowRemarksModal(true);
  };
  const handleCloseModal = () => setShowRemarksModal(false);

  return {
    states: {
      data,
      filteredData,
      selectedStatus,
      showRemarksModal,
      remarksDetails,
    },
    functions: {
      onPressOrderNow,
      setSelectedStatus,
      onPressRemarks,
      handleCloseModal,
    },
  };
};

export default useSalesOrderRequestViewModel;
