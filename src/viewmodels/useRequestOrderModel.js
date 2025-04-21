import {useCallback, useRef, useState} from 'react';
import {icons} from '../assets';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {CLIENT} from '../../config';
import {setErrorModal} from '../redux/generalSlice';

const useRequestOrderModel = ({navigation}) => {
  const dispatch = useDispatch();
  const [tempData, setTempData] = useState(null);
  const scrollViewRef = useRef(null);
  const {user} = useSelector(state => state.auth);
  const [expandedOrder, setExpandedOrder] = useState(false);
  const [currentStep, setCurrentStep] = useState(1.1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [productsLoading, setProductsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [issuingStore, setIssuingStores] = useState([]);
  const [issuingStoreLoading, setIssuingStoresLoading] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [saleOrderLoading, setSaleOrderLoading] = useState(false);
  const allSteps = [1.1, 2.1, 2.2, 3.1, 3.2, 4.1];
  const [orderResponce, setOrderResponce] = useState(null);
  const [orderDetails, setOrderDetails] = useState({
    orderType: '---',
    product: '---',
    quantity: '--',
    price: '---',
    location: '---',
    transport: '---',
  });

  const fetchProducts = async () => {
    try {
      setProductsLoading(true);
      const res = await get(endpoints.products.getList);
      if (res?.d?.results?.length > 0) {
        setProducts(res?.d?.results);
      } else {
        setProducts([]);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setProductsLoading(false);
    }
  };
  const fetchIssingStores = async () => {
    try {
      let apiData = {
        'sap-client': CLIENT,
        $format: 'json',
      };
      setIssuingStoresLoading(true);
      const res = await get(endpoints.account.issuingStore, apiData);
      if (res?.d?.results?.length > 0) {
        setIssuingStores(
          res?.d?.results
            ?.filter(store => store?.DIST === user?.SDIST)
            ?.map(store => ({label: store?.NAME, value: store?.WH})),
        );
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setIssuingStoresLoading(false);
    }
  };

  const fetchOrderPrice = async () => {
    let apiData = {
      Product: orderDetails['2.1']?.product?.Material,
      Customer: user?.CUSTCODE,
      PaymentMode:
        orderDetails['1.1']?.orderType?.value === 'Cash'
          ? '01'
          : orderDetails['1.1']?.orderType?.value === 'Credit'
          ? '02'
          : '03',
      Location: orderDetails['3.1']?.location?.value === 'Plant' ? '01' : '02',
      Quantity: orderDetails['2.2']?.quantity?.toString(),
    };
    try {
      setPriceLoading(true);
      const res = await post(endpoints.order.getOrderPrice, apiData);
      console.log('RESS', res);
      setOrderDetails({
        ...orderDetails,
        [2.1]: {
          product: {
            ...orderDetails[2.1].product,
            price: res?.d?.Price,
          },
        },
      });
    } catch (e) {
      console.log('Error', e);
    } finally {
      setPriceLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (currentStep == 2.1) {
        fetchProducts();
      }
    }, [currentStep]),
  );

  const toggleAccordion = expand => {
    setExpandedOrder(expand);
  };

  const resetIssuingStores = () => setIssuingStores([]);

  const handleOrderDetail = async item => {
    if (item?.step == 4.2) {
      setExpandedOrder(true);
    } else {
      setExpandedOrder(false);
    }
    setCurrentStep(item?.step);
    if (orderDetails[item.step]) {
      let bac = allSteps?.filter(step => item?.step < step);
      let temp = {...orderDetails};
      delete temp[item.step];
      bac.forEach(step => {
        delete temp[step];
      });
      setTempData(null);
      setOrderDetails(temp);
      return;
    }
    setOrderDetails({
      ...orderDetails,
      [item?.id]: {[item?.property]: item?.value},
    });
    setTempData(null);
  };

  const locations = [
    {label: 'Plant', value: 'Plant', icon: icons.factory},
    {label: 'Warehouse', value: 'Warehouse', icon: icons.building},
  ];

  const isPlant = orderDetails[3.1]?.location?.value === 'Plant';
  const transportModes = [
    ...(isPlant
      ? [
          {
            label: 'Company Carriage',
            value: 'companyCarriage',
            icon: icons.companyTruck,
          },
        ]
      : [
          {
            label: 'Own Carriage',
            value: 'ownCarriage',
            icon: icons.personalTruck,
          },
        ]),
  ];

  const closeModal = () => {
    navigation.goBack();
    setShowSuccessModal(false);
  };

  const handleCancelOrder = () => navigation.pop();
  const handleSubmit = async () => {
    let apiData = {
      Product: orderDetails['2.1']?.product?.Material,
      Customer: user?.CUSTCODE,
      Deliverytype:
        orderDetails['4.1']?.transport?.deliveryType?.value ===
        'companyCarriage'
          ? 'CC'
          : 'OC',
      PaymentMode:
        orderDetails['1.1']?.orderType?.value === 'Cash'
          ? '01'
          : orderDetails['1.1']?.orderType?.value === 'Credit'
          ? '02'
          : '03',
      Location: orderDetails['3.1']?.location?.value === 'Plant' ? '01' : '02',
      Quantity: orderDetails['2.2']?.quantity?.toString(),
      Status: '01',
    };
    if (orderDetails['3.2']?.transport?.issuingStore?.value) {
      apiData.Store = orderDetails['3.2']?.transport?.issuingStore?.value;
    }
    if (orderDetails['4.1']?.remarks) {
      apiData.Remarks = orderDetails['4.1'].remarks;
    }

    try {
      setSaleOrderLoading(true);
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      if (res?.d?.Msg === 'Sales Order Request Created Successfully') {
        setShowSuccessModal(true);
        setOrderResponce(res?.d);
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setSaleOrderLoading(false);
    }
  };

  const handleNext = () => {
    currentStep === 2.2
      ? handleQuantySelection()
      : currentStep === 4.1
      ? handleTransport()
      : handleSubmit();
  };

  const handleTransport = () => {
    if (
      orderDetails[2.1]?.product?.price &&
      tempData !== null &&
      ((orderDetails['3.1']?.location?.value === 'Plant' &&
      tempData?.issuingStore === ''
        ? true
        : false) ||
        (orderDetails['3.1']?.location?.value === 'Warehouse' &&
        tempData.issuingStore !== ''
          ? true
          : false))
    ) {
      let _price = orderDetails[2.1]?.product?.price;
      if (_price > 0) {
        handleOrderDetail({
          value: tempData,
          property: 'transport',
          step: 4.2,
          id: 4.1,
        });
      } else {
        dispatch(
          setErrorModal({
            show: true,
            message: 'Price should be greater than 0',
          }),
        );
      }
    }
  };

  const handleQuantySelection = () => {
    let _qunantity = parseFloat(tempData);
    if (_qunantity > 0) {
      handleOrderDetail({
        property: 'quantity',
        value: tempData,
        step: 3.1,
        id: 2.2,
      });
    } else {
      dispatch(
        setErrorModal({
          show: true,
          message: 'Quantity should be greater than 0',
        }),
      );
    }
  };

  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: 0, animated: true});
    }
  };

  console.log(
    (orderDetails[2.1]?.product?.price &&
      tempData?.deliveryType?.value !== '' &&
      (orderDetails['3.1']?.location?.value === 'Plant' ||
      tempData?.issuingStore
        ? true
        : false)) ||
      (orderDetails['3.1']?.location?.value === 'Warehouse' &&
      tempData?.issuingStore
        ? true
        : false),
    'huihiug',
  );

  console.log(
    orderDetails['3.1']?.location?.value === 'Warehouse' &&
      tempData?.issuingStore &&
      tempData.issuingStore !== ''
      ? true
      : false,
    tempData,
  );

  let showNavButton =
    currentStep == 2.2 || currentStep == 4.1 || currentStep == 4.2
      ? true
      : false;
  return {
    states: {
      orderDetails,
      expandedOrder,
      currentStep,
      products,
      transportModes,
      issuingStore,
      locations,
      showSuccessModal,
      productsLoading,
      priceLoading,
      issuingStoreLoading,
      saleOrderLoading,
      scrollViewRef,
      orderResponce,
      tempData,
      showNavButton,
    },
    functions: {
      toggleAccordion,
      handleOrderDetail,
      handleCancelOrder,
      handleSubmit,
      fetchOrderPrice,
      fetchIssingStores,
      resetIssuingStores,
      scrollToTop,
      closeModal,
      handleNext,
      setTempData,
    },
  };
};

export default useRequestOrderModel;
