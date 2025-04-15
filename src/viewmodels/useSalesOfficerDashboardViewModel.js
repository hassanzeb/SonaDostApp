import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {COLORS} from '../theme/colors';
import {useSelector} from 'react-redux';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';

const useSalesOfficerDashboardViewModel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state?.auth);
  const [countObject, setCountObject] = useState({});
  const [loading, setLoading] = useState(false);
  const [salesPieData, setSalesPieData] = useState([]);

  const onPressDrawer = () => navigation.openDrawer();

  const getSalesOrderRequest = async status => {
    try {
      let apiData = {
        $filter: `SalesGroup eq 'GUJ' and Status eq '${status}'`,
        $format: 'json',
      };
      const res = await get(endpoints.sales.getSalesOrderRequest, apiData);
      return res?.d?.results?.length;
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
        $filter: `SalesDistrict eq'GUJ'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.get, apiData);
      if (res?.d?.results?.length > 0) {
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

  useFocusEffect(
    useCallback(() => {
      getSaleOfficerTarget();
      setLoading(true);
      Promise.all([
        getSalesOrderRequest('01'),
        getSalesOrderRequest('02'),
        getSalesOrderRequest('03'),
      ])
        .then(data => {
          setCountObject({
            '01': data[0] ?? '0',
            '02': data[1] ?? '0',
            '03': data[2] ?? '0',
          });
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
        title: 'New Request',
        value: countObject ? countObject['01'] : '0',
        to: 'OrderRequests',
        params: '01',
        percentage: 2.84,
        duration: 'since last week',
        icon: icons.newRequest,
      },
      {
        title: 'Approved Request',
        value: countObject ? countObject['02'] : '0',
        to: 'OrderRequests',
        percentage: 48.12,
        params: '02',
        duration: 'since last month',
        icon: icons.approvedRequest,
      },
      {
        title: 'Rejected Request',
        value: countObject ? countObject['03'] : '0',
        to: 'OrderRequests',
        percentage: 6.23,
        params: '03',
        duration: 'last month',
        icon: icons.rejectedRequest,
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
  const newOrderData = [
    {value: 16, label: 'Sona Urea'},
    {value: 24, label: 'Sona Zinc'},
    {value: 85, label: 'Sona Boron'},
    {value: 73, label: 'FFC DAP'},
    {value: 65, label: 'FFC SOP'},
    {value: 55, label: 'FFC MOP'},
  ];

  const approvedData = [
    {value: 6},
    {value: 18},
    {value: 73},
    {value: 65},
    {value: 55},
    {value: 9},
  ];
  const productWiseData = [
    {
      stacks: [
        {value: 1400, color: COLORS.barConsumed},
        {
          value: 600,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'Sona Urea',
    },
    {
      stacks: [
        {value: 500, color: COLORS.barConsumed},
        {
          value: 1000,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'Sona Zinc',
    },
    {
      stacks: [
        {value: 1200, color: COLORS.barConsumed},
        {
          value: 1300,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'Sona Boron',
    },
    {
      stacks: [
        {value: 1300, color: COLORS.barConsumed},
        {
          value: 1000,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'FFC DAP',
    },
    {
      stacks: [
        {value: 900, color: COLORS.barConsumed},
        {
          value: 1200,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'FFC SOP',
    },
    {
      stacks: [
        {value: 700, color: COLORS.barConsumed},
        {
          value: 1100,
          color: COLORS.barBalanced,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
        },
      ],
      label: 'FFC MOP',
    },
  ];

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
