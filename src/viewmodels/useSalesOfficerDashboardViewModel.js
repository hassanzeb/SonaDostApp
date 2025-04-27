import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {COLORS} from '../theme/colors';
import {useDispatch, useSelector} from 'react-redux';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {setAllowNavigation} from '../redux/generalSlice';

const useSalesOfficerDashboardViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {user} = useSelector(state => state?.auth);
  const [countObject, setCountObject] = useState({});
  const [loading, setLoading] = useState(false);
  const [salesPieData, setSalesPieData] = useState([]);
  const [productWiseData, setProductWiseData] = useState([]);
  const [newOrderData, setNewOrderData] = useState([]);
  const [approvedData, setApprovedData] = useState([]);

  const onPressDrawer = () => navigation.openDrawer();

  const getSalesOrderRequest = async status => {
    try {
      let apiData = {
        $filter: `SalesGroup eq '${user?.SalesGroup}' and Status eq '${status}'`,
        $format: 'json',
      };
      const res = await get(endpoints.sales.getSalesOrderRequest, apiData);
      return res?.d?.results;
    } catch (e) {
      console.log('Error', e);
    }
  };

  const fetchPermissions = async dispatch => {
    try {
      let apiData = {
        $format: 'json',
      };
      const res = await get(endpoints.account.permissions, apiData);
      if (res?.d?.results?.length > 0) {
        dispatch(
          setAllowNavigation({
            So: res?.d?.results[0]?.So,
            SoReq: res?.d?.results[0]?.SoReq,
            TopUp: res?.d?.results[0]?.TopUp,
          }),
        );
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  const getSaleOfficerTarget = async () => {
    try {
      let totalAllocated = 0;
      let totalAvaiable = 0;
      let totalConsumed = 0;
      let apiData = {
        $filter: `SalesDistrict eq'${user?.SalesGroup}'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.getProductWise, apiData);
      if (res?.d?.results?.length > 0) {
        getProductWiseQupota(res?.d?.results);
        let data = res?.d?.results;
        data?.forEach(quota => {
          totalAllocated += parseFloat(quota?.Allocated);
          totalAvaiable += parseFloat(quota?.Available);
          totalConsumed += parseFloat(quota?.Consumed);
        });
        
        setSalesPieData([
          {value: totalConsumed, color: COLORS.PieConsumed, label: 'Consumed'},
          {value: totalAvaiable, color: COLORS.PieBalance, label: 'Balance'},
          {
            value: totalAllocated,
            color: COLORS.PieAllocate,
            label: 'Allocated',
          },
        ]);
      } else {
        setSalesPieData([]);
      }
    } catch (e) {
      setSalesPieData([]);
    }
  };

  const getProductWiseQupota = data => {
    let pwd = data?.map(record => ({
      stacks: [
        {
          value: record?.Consumed ? parseFloat(record?.Consumed) : 0,
          color: COLORS.barConsumed,
        },
        {
          value: record?.Available ? parseFloat(record?.Available) : 0,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: record?.MatDesc,
    }));

    setProductWiseData(pwd);
  };
  const mergeDuplicateLabels = data => {
    const labelMap = {};

    data?.forEach(item => {
      if (labelMap[item?.label]) {
        labelMap[item?.label] += item?.value;
      } else {
        labelMap[item?.label] = item?.value;
      }
    });

    return Object.entries(labelMap)?.map(([label, value]) => ({
      label,
      value,
    }));
  };

  useFocusEffect(
    useCallback(() => {
      getSaleOfficerTarget();
      fetchPermissions(dispatch);
      setLoading(true);
      Promise.all([
        getSalesOrderRequest('01'),
        getSalesOrderRequest('02'),
        getSalesOrderRequest('03'),
        getSalesOrderRequest('05'),
      ])
        .then(data => {
          setCountObject({
            '01': data[0]?.length ?? '0',
            '02': data[1]?.length ?? '0',
            '03': data[2]?.length ?? '0',
            '05': data[3]?.length ?? '0',
          });
          setNewOrderData(
            mergeDuplicateLabels(
              data[0]?.map(item => ({
                label: item?.ProductDesc,
                value: parseFloat(item?.Quantity),
              })),
            ),
          );
          setApprovedData(
            mergeDuplicateLabels(
              data[1]?.map(item => ({
                label: item?.ProductDesc,
                value: parseFloat(item?.Quantity),
              })),
            ),
          );
          setLoading(false);
        })
        .catch(e => {
          console.log('E', e);
          setLoading(false);
        });
    }, []),
  );

  const data = {
    orderOverview: [
      {
        title: 'New Requests',
        value: countObject ? countObject['01'] : '0',
        to: 'OrderRequests',
        params: '01',
        icon: icons.newRequest,
      },
      {
        title: 'Approved Requests',
        value: countObject ? countObject['02'] : '0',
        to: 'OrderRequests',
        params: '02',
        icon: icons.approvedRequest,
      },
      {
        title: 'Rejected Requests',
        value: countObject ? countObject['03'] : '0',
        to: 'OrderRequests',
        params: '03',
        icon: icons.rejectedRequest,
      },
      {
        title: 'Expired Requests',
        value: countObject ? countObject['05'] : '0',
        to: 'OrderRequests',
        params: '05',
        icon: icons.expire,
      },
    ],
    quotaSummary: {
      title: 'Quota Summary',
      icon: icons.quotaSummary,
      to: 'QuotaSummary',
    },
    notifications: {
      title: 'Activity Notification',
      icon: icons.activity,
      to: 'OrderRequests',
    },
  };
  const allocatedQuotaData = [
    {value: 2000, label: 'Sona Urea'},
    {value: 2200, label: 'Sona Zinc'},
    {value: 2500, label: 'Sona Boron'},
    {value: 2300, label: 'FFC DAP'},
    {value: 2100, label: 'FFC SOP'},
    {value: 1800, label: 'FFC MOP'},
  ];
  const usedQuotaData = [
    {value: 1000},
    {value: 1100},
    {value: 1200},
    {value: 1300},
    {value: 900},
    {value: 700},
  ];
  // const newOrderData = [
  //   {value: 16, label: 'Sona Urea'},
  //   {value: 24, label: 'Sona Zinc'},
  //   {value: 85, label: 'Sona Boron'},
  //   {value: 73, label: 'FFC DAP'},
  //   {value: 65, label: 'FFC SOP'},
  //   {value: 55, label: 'FFC MOP'},
  // ];

  // const approvedData = [
  //   {value: 6},
  //   {value: 18},
  //   {value: 73},
  //   {value: 65},
  //   {value: 55},
  //   {value: 9},
  // ];

  const onPressTile = item => {
    if (item?.params) {
      navigation.navigate(item?.to, {status: item?.params});
    } else {
      navigation.navigate(item?.to);
    }
  };

  return {
    states: {
      data,
      newOrderData,
      approvedData,
      allocatedQuotaData,
      usedQuotaData,
      productWiseData,
      salesPieData,
      user,
      loading,
    },
    functions: {
      onPressTile,
      onPressDrawer,
    },
  };
};

export default useSalesOfficerDashboardViewModel;
