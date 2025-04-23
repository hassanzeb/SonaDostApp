import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {cleanNumber, formatCurrency, showToast} from '../utils';
import {useDispatch} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {COLORS} from '../theme/colors';
import Clipboard from '@react-native-clipboard/clipboard';

const useOrderSummaryViewModel = ({navigation, route}) => {
  const item = route?.params || {};
  const dispatch = useDispatch();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createOrderLoading, setCreateOrderLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fiData, setfiData] = useState([]);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [paymentTerms, setPaymentTerms] = useState([]);
  const [showDropDown, setShowDropDown] = useState(false);
  const [saleOrderResponce, setSaleOrderResponce] = useState(null);
  const [showMessagesModal, setShowMessagesModal] = useState(false);
  const [selectedPercentage, setSelectedPercentage] = useState(0);
  const [message, setMessage] = useState(null);
  const [orderNumber, setOrderNumber] = useState(null);
  const [showAskModal, setShowAskModal] = useState(false);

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
    } catch (e) {
      console.log('Error fetching data:', e);
    } finally {
      setLoading(false);
    }
  };

  const onPressTerm = item => setSelectedTerm(item);

  const onPressPaymentTermDropdDown = value => setShowDropDown(value);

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
      fetchPaymentTerms();
      getFis();
    }, []),
  );
  let orderDetails = [
    {
      label: 'Request Id:',
      value: item?.ReqId ?? '--',
    },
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
    {
      label: 'Quantity(BAG):',
      value: item?.Quantity ? cleanNumber(item?.Quantity) : '--',
    },
    {
      label: 'Request Price',
      value: item?.Price ? formatCurrency(item?.Price) : item?.Price ?? '--',
    },
    item?.NewPrice && {
      label: 'Current Price:',
      value: item?.NewPrice ? formatCurrency(item?.NewPrice) : '--',
      isHighlighted: true,
      color:
        parseFloat(item?.NewPrice) > parseFloat(item?.Price)
          ? COLORS.rejected
          : COLORS.green,
    },
    item?.NewPrice && {
      label: 'Price Difference:',
      value: formatCurrency(item?.NewPrice - item?.Price),
      isHighlighted: true,
      color:
        parseFloat(item?.NewPrice) > parseFloat(item?.Price)
          ? COLORS.rejected
          : COLORS.green,
    },
    {
      label: 'Location:',
      value: item?.Location === '01' ? 'Plant' : 'Warehouse',
    },
    {
      label: 'Delivery Type:',
      value: item?.Deliverytype ?? '--',
    },
    item?.PayTerm && {
      label: 'Payment Term:',
      value: item?.PayTermDesc ?? '--',
    },
    item?.StoreDesc && {
      label: 'Issuing Store:',
      value: item?.StoreDesc ?? '--',
    },
    {
      label: 'Grand Total',
      value: item?.NewPrice
        ? formatCurrency(item?.NewPrice)
        : formatCurrency(item?.Price),
      isBold: true,
    },
  ].filter(Boolean);

  const calculateConsumedInCashCase = (_item, index) => {
    let totalOrderAmount = parseFloat(
      item?.NewPrice ? item?.NewPrice : item?.Price,
    );
    const totalFiAmount = fiData?.reduce((sum, fi) => {
      const amount = parseFloat(fi?.Amount);
      return !isNaN(amount) ? sum + amount : sum;
    }, 0);
    const totalFiAmountExceptLast = fiData?.slice(0, -1)?.reduce((sum, fi) => {
      const amount = parseFloat(fi?.Amount);
      return !isNaN(amount) ? sum + amount : sum;
    }, 0);
    if (fiData?.length - 1 !== index) {
      return formatCurrency(_item?.Amount);
    }
    if (totalFiAmount < totalOrderAmount) {
      return formatCurrency(0);
    }
    return formatCurrency(totalOrderAmount - totalFiAmountExceptLast);
  };

  const fiDetails = (_item, index) => {
    const details = [
      {
        label: 'FI Type:',
        value: item?.PaymentMode === '03' ? 'DCF' : _item?.PaymentMode ?? '--',
      },
      {label: 'Instrument Number:', value: _item?.FI_No ?? '--'},
      {label: 'Doc Date:', value: _item?.EnteredOn},
      {
        label: 'Amount:',
        value: _item?.Amount
          ? formatCurrency(_item?.Amount)
          : _item?.Amount ?? '--',
      },
      {
        label: 'Consumed:',
        value:
          item?.PaymentMode === '01'
            ? calculateConsumedInCashCase(_item, index)
            : _item?.consumedAmount
            ? formatCurrency(_item?.consumedAmount)
            : 0,
      },
    ];
    return details;
  };

  const toggleAccordion = index => {
    // let temp = [...fiData];
    // temp[index].isOpen = !temp[index]?.isOpen;
    // setfiData(temp);
  };

  const onSelectFi = index => {
    let temp = [...fiData];
    const totalOrderAmount = parseFloat(
      item?.NewPrice ? item?.NewPrice : item?.Price,
    );
    let totalConsumedAmount = 0;
    temp.forEach(fi => {
      if (fi?.consumedAmount) {
        totalConsumedAmount += fi.consumedAmount;
      }
    });
    const fi = temp[index];
    const fiAmount = parseFloat(fi?.Amount ?? 0);
    const remainingAmount = totalOrderAmount - totalConsumedAmount;
    if (!fi?.Checked && totalConsumedAmount >= totalOrderAmount) {
      dispatch(
        setErrorModal({
          show: true,
          message:
            'You have already selected the required amount for your order',
        }),
      );
      return;
    }
    fi.Checked = !fi?.Checked;
    if (fi.Checked) {
      fi.consumedAmount = Math.min(fiAmount, remainingAmount);
    } else {
      fi.consumedAmount = 0;
    }
    totalConsumedAmount = temp.reduce(
      (sum, fi) => sum + (fi?.consumedAmount || 0),
      0,
    );
    const percentage = Number(
      ((totalConsumedAmount / totalOrderAmount) * 100).toFixed(2),
    );
    setSelectedPercentage(percentage);
    setfiData(temp);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigation.goBack();
  };

  const handleCancel = () => navigation.pop();

  const onPressGenerateSalesOrder = () => setShowAskModal(true);

  const onPressNo = () => setShowAskModal(false);

  const handleSubmit = async () => {
    setShowAskModal(false);
    let apiData = {
      ReqId: item?.ReqId,
      RETURNSet: [],
    };
    try {
      const totalPrice = parseFloat(
        item?.NewPrice ? item?.NewPrice : item?.Price,
      );
      let totalAmounForFi = 0;
      const selectedFis = item?.PaymentMode == '01' ? fiData : [];
      fiData.forEach(_item => {
        if (_item?.Checked || item?.PaymentMode == '01') {
          totalAmounForFi += parseFloat(_item?.Amount);
          if (item?.PaymentMode !== '01') {
            selectedFis.push({FidNo: _item?.FI_No});
          }
        }
      });
      if (item?.PaymentMode == '02' && !selectedTerm) {
        throw new Error('Please Select Payment Term');
      }
      if (totalAmounForFi < totalPrice) {
        throw new Error('Insufficient Balance');
      }
      if (item?.PaymentMode !== '01') {
        apiData.FIDSet = selectedFis;
      }
      if (item?.PaymentMode === '02') {
        apiData.PayTerm = selectedTerm?.Pay_Term;
      }
      setCreateOrderLoading(true);
      console.log('apiData', apiData);
      const res = await post(endpoints.sales.createOrder, apiData);
      if (res?.d?.RETURNSet?.results?.length > 0) {
        let index = null;
        setSaleOrderResponce(res?.d?.RETURNSet?.results);
        let hasCreated = res?.d?.RETURNSet?.results?.some((record, _index) => {
          if (record?.SO !== '') {
            index = _index;
          }
          return record?.SO !== '';
        });
        setOrderNumber(res?.d?.RETURNSet?.results[index]?.SO);
        if (hasCreated) {
          setMessage(res?.d?.RETURNSet?.results[index]?.Msg);
          setShowSuccessModal(true);
          return;
        }
        setShowMessagesModal(true);
        return;
      }
      throw new Error('Something went wrong!');
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setCreateOrderLoading(false);
    }
  };

  const onCloseMessageModal = () => setShowMessagesModal(false);

  const copyToClipboard = () => {
    Clipboard.setString(orderNumber);
    showToast({
      type: 'success',
      message: 'Sale Order Id copied to clipboard',
    });
  };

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
      showDropDown,
      saleOrderResponce,
      showMessagesModal,
      selectedPercentage,
      message,
      showAskModal,
    },
    functions: {
      toggleAccordion,
      fiDetails,
      handleCloseModal,
      handleCancel,
      handleSubmit,
      onSelectFi,
      onPressTerm,
      onPressPaymentTermDropdDown,
      onCloseMessageModal,
      copyToClipboard,
      onPressGenerateSalesOrder,
      onPressNo,
    },
  };
};

export default useOrderSummaryViewModel;
