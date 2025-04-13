import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {showToast} from '../utils';

const useOrderSummaryViewModel = ({navigation, route}) => {
  const item = route?.params || {};
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createOrderLoading, setCreateOrderLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fiData, setfiData] = useState([]);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [paymentTerms, setPaymentTerms] = useState([]);

  const getFis = async () => {
    let apiData = {
      $filter: `ReqId eq '${item?.ReqId}' and PaymentMode eq '${item?.PaymentMode}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.fi.getFi, apiData);
      if (res?.d?.results?.length > 0) {
        setfiData(res?.d?.results);
      }
      fetchPaymentTerms();
    } catch (e) {
      console.log('Error fetching data:', e);
    } finally {
      setLoading(false);
    }
  };
  const onPressTerm = item => setSelectedTerm(item);

  const fetchPaymentTerms = async () => {
    try {
      let apiData = {
        $format: 'json',
      };
      const res = await get(endpoints.sales.getPaymentTerms, apiData);
      if (res?.d?.results?.length > 0) {
        setPaymentTerms(res?.d?.results);
      } else {
        setPaymentTerms([]);
      }
    } catch (e) {
      setPaymentTerms([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getFis();
    }, []),
  );
  let orderDetails = [
    {
      label: 'Order Type:',
      value:
        item?.PaymentMode === '01'
          ? 'Cash'
          : item?.PaymentMode === '02'
          ? 'Credit'
          : 'DCF',
    },
    {
      label: 'Product:',
      value: item?.ProductDesc ?? '--',
    },
    {label: 'Quantity(BAG):', value: item?.Quantity ?? '--'},
    {label: 'Price', value: item?.Price ?? '--'},
    {
      label: 'Location:',
      value: item?.Location === '01' ? 'Plant' : 'Warehouse',
    },
    {
      label: 'Grand Total',
      value: item.Price ? 'MRP' + item?.Price : '--',
      isBold: true,
    },
  ];

  const fiDetails = item => [
    {label: 'FI Type:', value: item?.PaymentMode ?? '--'},
    {label: 'Instrument Number:', value: item?.FI_No ?? '--'},
    {label: 'Doc Date:', value: item?.EnteredOn},
    {label: 'Amount:', value: item?.Amount},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...fiData];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setOrderData(temp);
  };
  const onSelectFi = index => {
    let temp = [...fiData];
    temp[index].Checked = !temp[index]?.Checked;
    setfiData(temp);
  };

  const handleCloseModal = () => setShowSuccessModal(false);

  const handleCancel = () => navigation.pop();

  const handleSubmit = async () => {
    let apiData = {
      ReqId: item?.ReqId,
      RETURNSet: [],
    };
    try {
      if (item?.PaymentMode !== '01') {
        const totalPrice = item?.Price ? parseFloat(item?.Price) : 0;
        let totalAmounForFi = 0;
        const selectedFis = [];
        fiData.forEach(_item => {
          if (_item?.Checked) {
            totalAmounForFi += parseFloat(_item?.Amount);
            selectedFis.push({FidNo: _item?.FI_No});
          }
        });
        if (item?.PaymentMode == '02' && !selectedTerm) {
          throw new Error('Please Select Payment Term');
        }
        if (selectedFis.length === 0) {
          throw new Error('Please select at least one FI');
        }
        if (totalAmounForFi < totalPrice) {
          throw new Error('Total amount for FI is less than the total price');
        }
        apiData.FIDSet = selectedFis;
        if (item?.PaymentMode === '02') {
          apiData.PayTerm = selectedTerm?.Pay_Term;
        }
      }
      setCreateOrderLoading(true);
      const res = await post(endpoints.sales.createOrder, apiData);
      if (res?.d?.RETURNSet?.results?.length > 0) {
        let hasError = res?.d?.RETURNSet?.results?.some(
          record => record?.Type == 'E',
        );
        if (hasError) {
          showToast({type: 'error', message: 'Issue while creating order'});
          return;
        }
        showToast({type: 'success', message: 'Order Created!'});
        navigation.goBack();
        return;
      }
      throw new Error('Something went wrong!');
    } catch (e) {
      showToast({type: 'error', message: e?.message});
    } finally {
      setCreateOrderLoading(false);
    }
  };

  const orderNumber = '129324549';

  return {
    states: {
      fiData,
      orderDetails,
      showSuccessModal,
      orderNumber,
      loading,
      createOrderLoading,
      paymentTerms,
      selectedTerm,
    },
    functions: {
      toggleAccordion,
      fiDetails,
      handleCloseModal,
      handleCancel,
      handleSubmit,
      onSelectFi,
      onPressTerm,
    },
  };
};

export default useOrderSummaryViewModel;
