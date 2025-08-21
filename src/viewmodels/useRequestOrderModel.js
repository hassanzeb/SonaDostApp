import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {icons} from '../assets';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {CLIENT} from '../../config';
import {setErrorModal} from '../redux/generalSlice';
import {universalSearch} from '../utils';
import {COLORS} from '../theme/colors';
import {vh, vw} from '../theme/dimenstion';
import {InteractionManager} from 'react-native';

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
  const [productImages, setProductImages] = useState([]);
  const [issuingStore, setIssuingStores] = useState([]);
  const [issuingStoreLoading, setIssuingStoresLoading] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [paymentTerms, setPaymentTerms] = useState([]);
  const [saleOrderLoading, setSaleOrderLoading] = useState(false);
  const allSteps = [1.1, 2.1, 2.2, 3.1, 3.2, 4.1];
  const [orderResponce, setOrderResponce] = useState(null);
  const [paymentTermLoading, setPaymentTermLoading] = useState(false);
  const [trasnportModeLoading, setTransportModeLoading] = useState(false);
  const [transportModes, setTransportModes] = useState([]);
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);
  const [modalType, setModalType] = useState('');
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    orderType: '---',
    product: '---',
    quantity: '--',
    price: '---',
    location: '---',
    transport: '---',
  });

  useLayoutEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: {display: 'none'},
    });
    return () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          backgroundColor: COLORS.homeHeaderColor,
          height: vh * 10,
          borderWidth: 0,
          borderTopLeftRadius: vw * 5,
          borderTopRightRadius: vw * 5,
          paddingBottom: vh * 1.5,
        },
      });
    };
  }, [navigation]);

  const fetchPaymentTerms = async () => {
    try {
      let apiData = {
        $format: 'json',
      };
      setPaymentTermLoading(true);
      const res = await get(endpoints.sales.getPaymentTerms, apiData);
      if (res?.d?.results?.length > 0) {
        setPaymentTerms(
          res?.d?.results?.map(res => ({
            label: res?.Description,
            value: res?.Pay_Term,
          })),
        );
      } else {
        setPaymentTerms([]);
      }
    } catch (e) {
      setPaymentTerms([]);
    } finally {
      setPaymentTermLoading(false);
    }
  };

  const onPressSubmit = () => {
    setModalType('create');
    setShowConfirmationModal(true);
  };

  const onPressNo = () => setShowConfirmationModal(false);

  useFocusEffect(
    useCallback(() => {
      if (currentStep == 2.1) {
        fetchProducts();
        fetchProductImages();
        setSearch('');
      }
      if (currentStep == 4.1) {
        fetchTransportMode();
      }
    }, [currentStep]),
  );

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

  useEffect(() => {
    if (search !== null) {
      const delayDebounceFn = setTimeout(() => {
        if (search === '') {
          setFilterData([]);
        } else {
          let searchData = universalSearch(
            search,
            ['Description', 'UrduDesc'],
            products,
          );
          setFilterData(searchData);
        }
      }, 1000);
      return () => {
        clearTimeout(delayDebounceFn);
      };
    }
  }, [search]);

  const fetchProductImages = async () => {
    try {
      const res = await get(endpoints.products.getImages);
      if (res?.d?.results?.length > 0) {
        setProductImages(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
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
    } finally {
      setIssuingStoresLoading(false);
    }
  };

  const returnProductImage = product => {
    let image = icons.placeholder;
    productImages.forEach(_product => {
      if (_product?.Matnr == product?.Material && _product?.Imagebase !== '') {
        const base64ImageString = `data:image/png;base64,${_product?.Imagebase}`;
        image = {uri: base64ImageString};
      }
    });
    return image;
  };

  const fetchOrderPrice = async (deliveryType, issuingStore) => {
    let apiData = {
      Product: orderDetails['2.1']?.product?.Material,
      Customer: user?.CUSTCODE,
      PaymentMode:
        orderDetails['1.1']?.orderType?.orderType?.value === 'Cash'
          ? '01'
          : orderDetails['1.1']?.orderType?.orderType?.value === 'Credit'
          ? '02'
          : '03',
      Location: orderDetails['3.1']?.location?.value === 'Plant' ? '01' : '02',
      Quantity: orderDetails['2.2']?.quantity?.toString(),
    };
    if (orderDetails['1.1']?.orderType?.orderType?.value == 'Credit') {
      apiData.PayTerm = orderDetails['1.1']?.orderType?.paymentTerms?.value;
    }
    if (deliveryType) {
      apiData.DeliveryType =
        deliveryType?.value == 'companyCarriage' ? 'CC' : 'OC';
    }
    if (issuingStore) {
      apiData.Store = issuingStore?.value;
    }
    try {
      setPriceLoading(true);
      const res = await post(endpoints.order.getOrderPrice, apiData);
      if (res?.d?.Msg) {
        dispatch(setErrorModal({show: true, message: res?.d?.Msg}));
      }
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

  const fetchTransportMode = async () => {
    try {
      let plantOptions = [
        {
          label: 'Company Carriage',
          value: 'companyCarriage',
          icon: icons.companyTruck,
        },
      ];
      let wareHosueOptions = [
        {
          label: 'Own Carriage',
          value: 'ownCarriage',
          icon: icons.personalTruck,
        },
      ];
      if (orderDetails[3.1]?.location?.value === 'Plant') {
        let apiData = {
          $filter: `Material eq '${orderDetails['2.1']?.product?.Material}' and SalesGroup eq '${user?.SDIST}'`,
          $format: 'json',
        };
        setTransportModeLoading(true);
        const res = await get(
          endpoints.sales.checkPlanTransportOption,
          apiData,
        );
        if (res?.d?.results?.length > 0) {
          if (res?.d?.results[0]?.Key == 'X') {
            plantOptions.push({
              label: 'Own Carriage',
              value: 'ownCarriage',
              icon: icons.personalTruck,
            });
          } else {
            setTempData({deliveryType: plantOptions[0]});
            fetchOrderPrice(plantOptions[0]);
          }
        } else {
          setTempData({deliveryType: plantOptions[0]});
          fetchOrderPrice(plantOptions[0]);
        }
        setTransportModes(plantOptions);
      } else {
        setTempData({deliveryType: wareHosueOptions[0]});
        fetchIssingStores();
        setTransportModes(wareHosueOptions);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setTransportModeLoading(false);
    }
  };

  const closeModal = () => {
    navigation.goBack();
    setShowSuccessModal(false);
  };

  const handleCancelOrder = () => {
    setModalType('cancel');
    setShowConfirmationModal(true);
  };

  const onPressCancel = () => {
    setShowConfirmationModal(false);
    navigation.pop();
  };

  const sendEmail = async _orderResponce => {
    let apiData = {
      Dealer: user?.CUSTCODE,
      Type: 'SOR',
      Reqid: _orderResponce?.ReqId,
      SOEmail: user?.SALE_OFFICER_EMAIL,
    };
    try {
      await post(endpoints.sales.sorEmail, apiData);
    } catch (e) {
      console.log('Error', e);
    }
  };
  const handleSubmit = async () => {
    setShowConfirmationModal(false);
    let apiData = {
      Product: orderDetails['2.1']?.product?.Material,
      Customer: user?.CUSTCODE,
      Deliverytype:
        orderDetails['4.1']?.transport?.deliveryType?.value ===
        'companyCarriage'
          ? 'CC'
          : 'OC',
      PaymentMode:
        orderDetails['1.1']?.orderType?.orderType?.value === 'Cash'
          ? '01'
          : orderDetails['1.1']?.orderType?.orderType?.value === 'Credit'
          ? '02'
          : '03',
      Location: orderDetails['3.1']?.location?.value === 'Plant' ? '01' : '02',
      Quantity: orderDetails['2.2']?.quantity?.toString(),
      Status: '01',
    };
    if (orderDetails['1.1']?.orderType?.paymentTerms?.value) {
      apiData.PayTerm = orderDetails['1.1']?.orderType?.paymentTerms?.value;
    }
    if (orderDetails['4.1']?.transport?.issuingStore?.value) {
      apiData.Store = orderDetails['4.1']?.transport?.issuingStore?.value;
    }
    if (orderDetails['4.1']?.remarks) {
      apiData.Remarks = orderDetails['4.1'].remarks;
    }
    try {
      setSaleOrderLoading(true);
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      setSaleOrderLoading(false);
      if (res?.d?.Msg === 'Sales Order Request Created Successfully') {
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            setShowSuccessModal(true);
            setOrderResponce(res?.d);
            sendEmail(res?.d);
          }, 200);
        });
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
    } finally {
      setSaleOrderLoading(false);
    }
  };

  const handleNext = () => {
    currentStep === 1.1
      ? handleOrderTypeSelection()
      : currentStep === 2.2
      ? handleQuantySelection()
      : currentStep === 4.1
      ? handleTransport()
      : onPressSubmit();
  };

  const handleTransport = () => {
    if (currentStep === 4.1 && !tempData?.deliveryType) {
      dispatch(
        setErrorModal({
          show: true,
          message: 'Please Select Transport',
        }),
      );
      return;
    }
    if (
      orderDetails['3.1']?.location?.value === 'Warehouse' &&
      !tempData?.issuingStore
    ) {
      dispatch(
        setErrorModal({
          show: true,
          message: 'Please Select Store',
        }),
      );
      return;
    }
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

  const handleOrderTypeSelection = () => {
    if (!tempData?.orderType?.value) {
      dispatch(
        setErrorModal({show: true, message: 'Please Select Order Type'}),
      );
      return;
    }
    if (tempData?.orderType?.value == 'Credit') {
      if (!tempData?.paymentTerms?.value) {
        dispatch(
          setErrorModal({show: true, message: 'Please Select Payment Term'}),
        );
        return;
      }
      handleOrderDetail({
        value: tempData,
        property: 'orderType',
        step: 2.1,
        id: 1.1,
      });
      return;
    }
    handleOrderDetail({
      value: tempData,
      property: 'orderType',
      step: 2.1,
      id: 1.1,
    });
  };

  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: 0, animated: true});
    }
  };

  let showNavButton =
    currentStep == 1.1 ||
    currentStep == 2.2 ||
    currentStep == 4.1 ||
    currentStep == 4.2
      ? true
      : false;
  return {
    states: {
      orderDetails,
      expandedOrder,
      currentStep,
      products,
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
      paymentTerms,
      paymentTermLoading,
      transportModes,
      trasnportModeLoading,
      search,
      filterData,
      modalType,
      showConfirmationModal,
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
      fetchPaymentTerms,
      returnProductImage,
      setSearch,
      onPressNo,
      onPressCancel,
    },
  };
};

export default useRequestOrderModel;
