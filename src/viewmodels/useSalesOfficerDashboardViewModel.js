import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {COLORS} from '../theme/colors';

const useSalesOfficerDashboardViewModel = () => {
  const navigation = useNavigation();

  const onPressDrawer = () => navigation.openDrawer();
  const data = {
    orderOverview: [
      {
        title: 'New Request',
        value: 160,
        to: 'OrderRequests',
        params: '01',
        percentage: 2.84,
        duration: 'since last week',
        icon: icons.newRequest,
      },
      {
        title: 'Approved Request',
        value: 348,
        to: 'OrderRequests',
        percentage: 48.12,
        params: '02',
        duration: 'since last month',
        icon: icons.approvedRequest,
      },
      {
        title: 'Rejected Request',
        value: 37,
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
  const salesPieData = [
    {value: 1000, color: COLORS.PieConsumed, label: 'Consumed'},
    {value: 800, color: COLORS.PieBalance, label: 'Balance'},
    {value: 1200, color: COLORS.PieAllocate, label: 'Allocated'},
  ];

  const onPressTile = item =>
    navigation.navigate(item?.to, {status: item?.params});

  return {
    states: {
      data,
      newOrderData,
      approvedData,
      allocatedQuotaData,
      usedQuotaData,
      productWiseData,
      salesPieData,
    },
    functions: {
      onPressTile,
      onPressDrawer,
    },
  };
};

export default useSalesOfficerDashboardViewModel;
