import React from 'react';
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import {icons, images} from '../../assets';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import {
  ConfimrationModal,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
} from '../../components';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal, setModalState} from '../../redux/generalSlice';
import {CommonActions} from '@react-navigation/native';

const now = moment();

const urduMonths = [
  'جنوری',
  'فروری',
  'مارچ',
  'اپریل',
  'مئی',
  'جون',
  'جولائی',
  'اگست',
  'ستمبر',
  'اکتوبر',
  'نومبر',
  'دسمبر',
];

const englishTitles = {
  Profile: 'My Profile',
  Ffc: 'Fertilizers',
  FfcSonaUrea: 'Sona Urea',
  FfcZinc: 'Sona Zinc',
  FfcMop: 'FFC MOP',
  FfcSop: 'FFC SOP',
  FfcDap: 'FFC DAP',
  FfcSonaBoron: 'Sona Boron',
  HelpDesk: 'Help Topic',
  PendingOrderInfo: 'Pending Orders',
  DealerTransferPriceInfo: 'Dealer Transfer\n Price',
  AccountBalanceInfo: 'Account Balance',
  ProductPriceListInfo: 'Product Price\n List',
  DealerSalesPriceInfo: 'Sales Profile',
  SalesOrderReportInfo: 'Sales Order\n Report',
  InvoiceReportInfo: 'Invoice Report',
  FfcFertilizerInfo: "FFC's Fertilizers",
  PendingOrders: 'Pending Orders',
  PendingOrderDetails: 'Pending Order',
  Dtp: 'Dealer Transfer\n Price',
  Notifications: 'Notifications',
  MoreOptions: 'More Options',
  OrderReport: 'Sales Order\n Report',
  SalesProifle: 'Sales Profile',
  ContactOfficers: 'Contact Officers',
  NewOrders: 'New Orders',
  InvoiceNotification: 'Invoice Notification',
  CancelledOrder: 'Cancelled Orders',
  InvoiceCancellation: 'Cancelled Invoice',
  FiNotification: 'FI Notification',
  FICancellations: 'Cancelled FI',
  OtherNotifications: 'Other Notifications',
  Dashboard: 'Dashboard',
  AccountBalance: 'Account Balance',
  AboutApp: 'About App',
  PrivacyPolicy: 'Privacy Policy',
  OrderLast30Days: 'Order Last\n30 Days',
  OrderLast60Days: 'Order Last\n60 Days',
  SalesCurrentMonth: `Sales ${moment().format('MMMM')}\n ${moment().format(
    'YYYY',
  )}`,
  InvoiceReport: 'Invoice Report',
  Pdf: 'Sale Order PDF',
  FFCTax: 'FFC',
  OFTRegistration: 'OFT Registration',
  TopUpRequest: 'Top Up Request',
  SalesOrderRequest: 'Request\nManagement',
  CreateSaleOrder: 'Create Order\nRequest',
  OftRegistration: 'OFT Registration\nGuide',
  CashCreditRatios: 'Cash Credit Ratios',
  OrderSummary: 'Order Summary',
  OFTRegHBL: 'OFT Registration',
  OFTRegMCB: 'OFT Registration',
  SalesPreviousYear: `Sales ${moment().year() - 1}`,
  QuotaSummary: 'Quota Summary',
  AvailableQuota: 'Available Quota',
  ProductWiseQouta: 'Dealer/Product Wise Quota',
  QuotaSummaryList: 'Quota Summary',
  UpdateRequestOrder: 'Update Sale Order Request',
  RequestHistory: 'Order Request\n Journey',
  AvailableQuotaForAllProducts: 'Available Quota',
  DealerAccountStatement: 'Dealer Account\nStatement',
  SalesCertificate: 'Annual Sales\nCertificate',
  SalesAnalysis: 'Sales Analysis\nReport',
  ChangePassword: 'Change\nPassword',
  AuthorityLetters: 'Authority Letters',
  RequestAuthorityLetter: 'E Authority Letter',
  OtherRequests: 'Other Requests',
};
const urduTitles = {
  Profile: 'میرا پروفائل',
  Ffc: 'کھاد',
  FfcSonaUrea: 'سونا یوریا',
  FfcZinc: 'سونا زنک',
  FfcMop: 'ایف ایف سی ایم او پی',
  FfcSop: 'ایف ایف سی ایس او پی',
  FfcDap: 'ایف ایف سی ڈی اے پی',
  FfcSonaBoron: 'سونا بوران',
  HelpDesk: 'مدد کے عنوانات',
  PendingOrderInfo: 'زیر التواء آرڈرز',
  DealerTransferPriceInfo: 'ڈیلر ٹرانسفر پرائس',
  AccountBalanceInfo: 'اکاؤنٹ بیلنس',
  ProductPriceListInfo: 'مصنوعات کی قیمت کی\nفہرست',
  DealerSalesPriceInfo: 'سیلز پروفائل',
  SalesOrderReportInfo: 'سیلز آرڈر کی رپورٹ',
  InvoiceReportInfo: 'انوائس رپورٹ',
  FfcFertilizerInfo: 'ایف ایف سی کی کھاد',
  PendingOrders: 'زیر التواء آرڈرز',
  PendingOrderDetails: 'زیر التواء آرڈرز',
  Dtp: 'ڈیلر ٹرانسفر پرائس',
  Notifications: 'اطلاعات',
  MoreOptions: 'مزید اختیارات',
  OrderReport: 'سیلز آرڈر کی رپورٹ',
  SalesProifle: 'سیلز پروفائل',
  ContactOfficers: 'افسران سے رابطہ کریں',
  NewOrders: 'آرڈر کی اطلاع',
  InvoiceNotification: 'انوائس کی اطلاع',
  CancelledOrder: 'منسوخ شدہ آرڈرز',
  InvoiceCancellation: 'منسوخ شدہ انوائس',
  FiNotification: 'ایف آئی کی اطلاع',
  FICancellations: 'منسوخ شدہ ایف آئی',
  OtherNotifications: 'دیگر اطلاعات',
  Dashboard: 'ڈیش  بورڈ',
  AccountBalance: 'اکاؤنٹ بیلنس',
  AboutApp: 'ایپ کے بارے میں',
  PrivacyPolicy: 'رازداری کی پالیسی',
  OrderLast30Days: 'آخری 30 دنوں کے آرڈر',
  OrderLast60Days: 'آخری 60 دنوں کے آرڈر',
  SalesCurrentMonth: `${urduMonths[now.month()]} ${now.year()} کی سیلز`,
  InvoiceReport: 'انوائس رپورٹ',
  FFCTax: ' ایف ایف سی ',
  OftRegistration: 'او ایف ٹی رجسٹریشن',
  CashCreditRatios: 'کیش کریڈٹ ریشوز',
  OFTRegHBL: 'او ایف ٹی رجسٹریشن',
  OFTRegMCB: 'او ایف ٹی رجسٹریشن',
  SalesPreviousYear: `سیلز  ${moment().year() - 1}`,
  AvailableQuota: 'دستیاب کوٹہ',
  AvailableQuotaForAllProducts: 'دستیاب کوٹہ',
  SalesOrderRequest: 'پچھلی آرڈر درخواستیں',
  CreateSaleOrder: 'آرڈر کی درخواست',
  DealerAccountStatement: 'کھاتے کی تفصیل',
  SalesCertificate: 'سالانہ سیلز سرٹیفکیٹ',
  SalesAnalysis: 'سیلز کا تجزیہ',
  ChangePassword: 'پاس ورڈ   تبدیل  کریں',
  RequestAuthorityLetter: 'ای-اتھارٹی لیٹر',
  RequestHistory: 'آرڈر درخواست کا سفر',
};

const returnTitle = props => {
  if (props?.route?.name === 'AccountBalance') {
    if (props?.route?.params?.type == 'Cash') {
      return 'Cash Balance';
    }
    if (props?.route?.params?.type == 'Credit') {
      return 'Credit Balance';
    }
    if (props?.route?.params?.type == 'DCF') {
      return 'DCF Balance';
    }
  }
  if (props?.route?.name === 'OrderRequests') {
    if (props?.route?.params?.status === '01') {
      return 'New Requests';
    }
    if (props?.route?.params?.status === '02') {
      return 'Approved Requests';
    }
    if (props?.route?.params?.status === '03') {
      return 'Rejected Requests';
    }
    if (props?.route?.params?.status === '05') {
      return 'Expired Requests';
    }
  }
  if (props?.route?.name === 'RequestForApproval') {
    if (props?.route?.params?.Status === '02') {
      return 'Approved Request';
    }
    if (props?.route?.params?.Status === '03') {
      return 'Rejected Request';
    }
    if (props?.route?.params?.Status === '05') {
      return 'Expired Request';
    }
    return 'Request For Approval';
  }

  if (props?.route?.name === 'Pdf') {
    return props?.route?.params?.screenName ?? 'PDF';
  }
  return englishTitles[props?.route?.name];
};

const returnUrduTitle = props => {
  if (props?.route?.name === 'AccountBalance') {
    if (props?.route?.params?.type == 'Cash') {
      return 'نقد بیلنس';
    }
    if (props?.route?.params?.type == 'Credit') {
      return 'بی جی بیلنس';
    }
    if (props?.route?.params?.type == 'DCF') {
      return 'ڈی سی ایف بیلنس';
    }
  }
  return urduTitles[props?.route?.name];
};
const CustomHeader = props => {
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [showConfrimationModal, setShowConfirmationModal] =
    React.useState(false);

  const {allowNavigation} = useSelector(state => state.general);

  if (
    props?.route?.name == 'Home' ||
    props?.route?.name === 'SalesOfficerDashboard'
  ) {
    return (
      <View style={styles.homeHeaderContainer}>
        <View style={styles.simpleRow}>
          <Image style={styles.sonaLogo} source={images.sonaDost} />
          <DMSansSemiBold style={styles.sonaDostHeading} name="Sona Dost" />
        </View>
        <View style={styles.simpleRow}>
          {props?.route?.name !== 'SalesOfficerDashboard' && (
            <Pressable
              onPress={() => props?.navigation?.navigate('Notifications')}
              android_ripple={true}
              style={styles.circleView}>
              <Image style={styles.circleIcons} source={icons.notification} />
            </Pressable>
          )}
          <Pressable
            onPress={() => props?.navigation?.openDrawer()}
            android_ripple={true}
            style={styles.circleView}>
            <Image style={styles.circleIcons} source={icons.drawer} />
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View imageStyle={styles.curvedView} style={styles.headerImage}>
      <View style={styles.row}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              if (
                props?.route?.name === 'CreateSaleOrder' ||
                props?.route?.name === 'UpdateRequestOrder'
              ) {
                setShowConfirmationModal(true);
                return;
              }
              const stackRoutes = props?.navigation?.getState()?.routes;
              const currentRouteIndex = stackRoutes?.findIndex(
                route => route.name === props.route.name,
              );
              if (currentRouteIndex === 0) {
                props?.navigation?.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{name: 'HomeStack'}],
                  }),
                );
              } else {
                props?.navigation?.goBack();
              }
            }}
            activeOpacity={0.8}
            style={styles.backViewContainer}>
            <Image style={styles.headerBackArrow} source={icons.backArrow} />
          </TouchableOpacity>
          <DMSansSemiBold
            style={[styles.title, {marginLeft: vw * 4, textAlign: 'left'}]}
            name={returnTitle(props)}
          />
        </View>
        {props?.route?.name === 'TopUpRequest' ||
        props?.route?.name === 'AuthorityLetters' ? (
          <LinearGradient
            style={styles.gradientButton}
            colors={COLORS.gradientButton}>
            <TouchableOpacity
              onPress={() => {
                if (props?.route?.name === 'AuthorityLetters') {
                  props?.navigation.navigate('RequestAuthorityLetter');
                  return;
                }
                if (allowNavigation?.TopUp?.toLowerCase() === 'x') {
                  dispatch(
                    setErrorModal({
                      show: true,
                      message: 'Topup request currently blocked by FFC',
                    }),
                  );
                  return;
                }
                dispatch(setModalState({type: 'topup', show: true}));
              }}
              style={styles.inherit}>
              <Image style={styles.addIcon} source={icons.addIcon} />
              <DMSansSemiBold style={styles.newButton} name={'New'} />
            </TouchableOpacity>
          </LinearGradient>
        ) : (
          user?.type === 'DEALER' && (
            <NotoNastaliqSemiBold
              name={returnUrduTitle(props)}
              style={[
                styles.title,
                {
                  textAlign: 'right',
                  height: vh * 5,
                  width: '40%',
                },
              ]}
            />
          )
        )}
      </View>
      <ConfimrationModal
        onPressNo={() => setShowConfirmationModal(false)}
        onPressYes={() => {
          setShowConfirmationModal(false);
          props?.navigation?.goBack();
        }}
        message={
          'Leaving this page will result in the loss of your entered data. Are you sure you want to proceed?'
        }
        show={showConfrimationModal}
      />
    </View>
  );
};

export default NavigationOptions = props => {
  return {
    header: () => <CustomHeader {...props} />,
  };
};

const styles = StyleSheet.create({
  headerImage: {
    height: vh * 16,
    width: vw * 100,
    backgroundColor: COLORS.screenHeaderColor,
  },
  homeHeaderContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: vw * 3,
    alignItems: 'center',
    height: vh * 16,
    paddingTop: vh * 2,
    backgroundColor: COLORS.homeHeaderColor,
  },
  backViewContainer: {
    width: vw * 15,
    borderRadius: vw * 5,
    height: vh * 4.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  row: {
    width: '100%',
    paddingHorizontal: vw * 3,
    marginTop: vh,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    height: '100%',
  },
  headerBackArrow: {
    height: vh * 1.5,
    width: vw * 10,
    resizeMode: 'contain',
  },
  title: {
    color: COLORS.white,
    fontSize: vh * 2,
  },
  gradientButton: {
    height: vh * 4.5,
    width: vw * 22,
    borderRadius: vw * 5,
  },
  inherit: {
    flexDirection: 'row',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {
    height: vh * 1.5,
    width: vw * 7,
    resizeMode: 'contain',
  },
  newButton: {
    fontSize: vh * 1.7,
    color: COLORS.white,
  },
  sonaLogo: {
    height: vh * 6,
    width: vw * 15,
    resizeMode: 'contain',
  },
  simpleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  sonaDostHeading: {
    color: COLORS.white,
    fontSize: vh * 2,
    marginLeft: vw * 2,
  },
  circleView: {
    height: vw * 10,
    width: vw * 10,
    marginRight: vw * 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 10) / 2,
    backgroundColor: COLORS.white,
  },
  circleIcons: {
    height: '55%',
    width: '55%',
    resizeMode: 'contain',
  },
});
