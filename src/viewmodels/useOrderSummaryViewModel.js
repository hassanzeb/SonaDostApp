import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {cleanNumber, formatCurrency, showToast} from '../utils';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal} from '../redux/generalSlice';
import {COLORS} from '../theme/colors';
import Clipboard from '@react-native-clipboard/clipboard';
import moment from 'moment';
import {InteractionManager, LayoutAnimation} from 'react-native';

const useOrderSummaryViewModel = ({navigation, route}) => {
  const {user} = useSelector(state => state.auth);
  const item = route?.params || {};
  const dispatch = useDispatch();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createOrderLoading, setCreateOrderLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fiData, setfiData] = useState([]);
  const [saleOrderResponce, setSaleOrderResponce] = useState(null);
  const [showMessagesModal, setShowMessagesModal] = useState(false);
  const [selectedPercentage, setSelectedPercentage] = useState(0);
  const [message, setMessage] = useState(null);
  const [orderNumber, setOrderNumber] = useState(null);
  const [showAskModal, setShowAskModal] = useState(false);
  const [expandedOrder, setShowExpandedOrder] = useState(true);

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

  useFocusEffect(
    useCallback(() => {
      getFis();
    }, []),
  );

  const sendEmail = async saleOrderNumber => {
    let apiData = {
      Dealer: user?.CUSTCODE,
      Type: 'SOC',
      SO: saleOrderNumber,
      SOEmail: user?.SALE_OFFICER_EMAIL,
    };
    try {
      await post(endpoints.sales.sorEmail, apiData);
    } catch (e) {
      console.log('Error', e);
    }
  };

  const changedFields =
    typeof item?.ChangedObjects === 'string'
      ? item?.ChangedObjects?.split('-')
      : [];

  const isHighlighted = key => changedFields?.includes(key);
  let orderDetails = [
    {
      label: 'Request ID:',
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
    item?.PayTerm && {
      label: 'Payment Term:',
      value: item?.PayTermDesc ?? '--',
      ...(isHighlighted('PayTerm')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Product:',
      value: item?.ProductDesc ?? '--',
      ...(isHighlighted('Product')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Quantity(BAG):',
      value: item?.Quantity ? cleanNumber(item?.Quantity) : '--',
      ...(isHighlighted('Quantity')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Request Price',
      value: item?.Price ? formatCurrency(item?.Price) : item?.Price ?? '--',
    },
    item?.NewPrice &&
      parseFloat(item?.Price) !== parseFloat(item?.NewPrice) && {
        label: 'Current Price:',
        value: item?.NewPrice ? formatCurrency(item?.NewPrice) : '--',
        isHighlighted: true,
        color:
          parseFloat(item?.NewPrice) > parseFloat(item?.Price)
            ? COLORS.rejected
            : COLORS.green,
      },
    item?.NewPrice &&
      parseFloat(item?.Price) - parseFloat(item?.NewPrice) > 0 && {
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
    item?.StoreDesc && {
      label: 'Store:',
      value: item?.Location === '01' ? 'Plant' : item?.StoreDesc ?? '--',
      ...(isHighlighted('Store')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Delivery Type:',
      value: item?.Deliverytype ?? '--',
    },

    {
      label: 'Grand Total',
      value: item?.NewPrice
        ? formatCurrency(item?.NewPrice)
        : formatCurrency(item?.Price),
      isBold: true,
    },
  ].filter(Boolean);

  // const calculateConsumedInCashCase = (_item, index) => {
  //   let totalOrderAmount = parseFloat(
  //     item?.NewPrice ? item?.NewPrice : item?.Price,
  //   );
  //   const totalFiAmount = fiData?.reduce((sum, fi) => {
  //     const amount = parseFloat(fi?.Amount);
  //     return !isNaN(amount) ? sum + amount : sum;
  //   }, 0);
  //   const totalFiAmountExceptLast = fiData?.slice(0, -1)?.reduce((sum, fi) => {
  //     const amount = parseFloat(fi?.Amount);
  //     return !isNaN(amount) ? sum + amount : sum;
  //   }, 0);
  //   if (fiData?.length - 1 !== index) {
  //     return formatCurrency(_item?.Amount);
  //   }
  //   if (totalFiAmount < totalOrderAmount) {
  //     return formatCurrency(_item?.Amount);
  //   }
  //   return formatCurrency(totalOrderAmount - totalFiAmountExceptLast);
  // };

  const fiDetails = (_item, index) => {
    const details = [
      {
        label: 'FI Type:',
        value: _item?.FI_Type ?? '--',
      },
      {label: 'Instrument Number:', value: _item?.FI_No ?? '--'},
      {
        label: 'Doc Date:',
        value: _item?.EnteredOn
          ? moment(_item?.EnteredOn).format('DD/MM/YYYY')
          : '--',
      },
      {
        label: 'Amount:',
        value: _item?.Amount
          ? formatCurrency(_item?.Amount)
          : _item?.Amount ?? '--',
      },
      {
        label: 'Consumed:',
        value: _item?.consumedAmount
          ? formatCurrency(_item?.consumedAmount)
          : 0,
      },
    ];
    return details;
  };

  const toggleAccordion = bool => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowExpandedOrder(bool);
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
      if (!totalPrice > 0) {
        throw new Error('Order cannot be generated for price 0');
      }
      let totalAmounForFi = 0;
      const selectedFis = [];
      fiData.forEach(_item => {
        if (_item?.Checked) {
          totalAmounForFi += parseFloat(_item?.Amount);
          selectedFis.push({FidNo: _item?.FI_No});
        }
      });
      apiData.FIDSet = selectedFis;
      if (totalAmounForFi < totalPrice) {
        throw new Error('Insufficient Balance');
      }
      if (item?.PaymentMode == '02') {
        apiData.PayTerm = item?.PayTerm;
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
          InteractionManager.runAfterInteractions(() => {
            setTimeout(() => {
              setShowSuccessModal(true);
              sendEmail(res?.d?.RETURNSet?.results[index]?.SO);
            }, 200);
          });
          return;
        }
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            setShowMessagesModal(true);
          }, 200);
        });
        return;
      }
      throw new Error('Something went wrong!');
    } catch (e) {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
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
      saleOrderResponce,
      showMessagesModal,
      selectedPercentage,
      message,
      showAskModal,
      expandedOrder,
    },
    functions: {
      toggleAccordion,
      fiDetails,
      handleCloseModal,
      handleCancel,
      handleSubmit,
      onSelectFi,
      onCloseMessageModal,
      copyToClipboard,
      onPressGenerateSalesOrder,
      onPressNo,
    },
  };
};

export default useOrderSummaryViewModel;
