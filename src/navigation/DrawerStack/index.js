/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/no-unstable-nested-components */
import {createDrawerNavigator} from '@react-navigation/drawer';
import {
  StyleSheet,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Switch,
  Platform,
  AppState,
  Keyboard,
} from 'react-native';
import {drawerIcons, icons, images} from '../../assets';
import Tabs from '../TabNavigator';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {
  ConfimrationModal,
  DMSansMedium,
  DMSansRegular,
  DMSansSemiBold,
} from '../../components';
import NavigationOptions from '../NavigationOptions';
import AccountBalance from '../../screens/AccountBalance';
import AboutApp from '../../screens/AboutApp';
import PrivacyPolicy from '../../screens/PrivacyPolicy';
import ContactOfficers from '../../screens/ContactOfficers';
import {useDispatch, useSelector} from 'react-redux';
import SalesOfficerStack from '../SalesOfficerStack';
import {setBiometrics, setUser} from '../../redux/authSlice';
import {Fragment, useEffect, useMemo, useRef, useState} from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';
import {setAllowNavigation, setErrorModal} from '../../redux/generalSlice';
import Pdf from '../../screens/Pdf';
import {post} from '../../api';
import endpoints from '../../api/endpoints';
import InactivityHandler from './components/Inactivity';
const DrawerStack = () => {
  const timeoutRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [localSelection, setLocalSelection] = useState(null);
  const dispatch = useDispatch();
  const lastBackgroundTimeRef = useRef(null);
  const {user, biometrics} = useSelector(state => state.auth);
  const Drawer = createDrawerNavigator();
  const timeOutDuration = useMemo(() => {
    return 0.5 * 60 * 1000;
  }, []);

  const resetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (user?.type === 'SALES') {
        post(endpoints.account.logout, {ID: user?.PNO}).catch(e => {
          console.log('Error', e);
        });
        dispatch(setUser(null));
        dispatch(
          setErrorModal({message: 'Application Session Expired', show: true}),
        );
      }
    }, 10 * 60 * 1000);
  };

  useEffect(() => {
    resetTimer();
    const appStateListener = AppState.addEventListener(
      'change',
      nextAppState => {
        if (nextAppState === 'background') {
          lastBackgroundTimeRef.current = Date.now();
        }
        if (nextAppState === 'active') {
          const now = Date.now();
          if (
            lastBackgroundTimeRef.current &&
            now - lastBackgroundTimeRef.current > timeOutDuration
          ) {
            if (user?.type === 'SALES') {
              post(endpoints.account.logout, {ID: user?.PNO}).catch(e => {
                console.log('Error', e);
              });
              dispatch(setUser(null));
              dispatch(
                setErrorModal({
                  message: 'Application Session Expired',
                  show: true,
                }),
              );
            }
          } else {
            resetTimer();
          }
        }
      },
    );

    const keyboardShowListener = Keyboard.addListener(
      'keyboardDidShow',
      resetTimer,
    );
    const keyboardHideListener = Keyboard.addListener(
      'keyboardDidHide',
      resetTimer,
    );

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      appStateListener.remove();
      keyboardShowListener.remove();
      keyboardHideListener.remove();
    };
  }, []);

  const onPressNo = () => {
    setShowModal(false);
  };

  const onPressYes = () => {
    setShowModal(false);
    onPressValue(localSelection);
  };

  const onPressValue = async localSelection => {
    try {
      const rnBiometrics = new ReactNativeBiometrics();
      const {available} = await rnBiometrics.isSensorAvailable();
      if (!available) {
        throw new Error('Biometric Not Available');
      }
      if (!localSelection) {
        const {keysExist} = await rnBiometrics.biometricKeysExist();
        if (keysExist) {
          await rnBiometrics.deleteKeys();
        }
        dispatch(setBiometrics({...biometrics, isBiometric: false}));
      } else {
        await rnBiometrics.createKeys();
        dispatch(setBiometrics({...biometrics, isBiometric: true}));
      }
    } catch (e) {
      dispatch(
        setErrorModal({
          show: true,
          message: e?.message,
        }),
      );
    }
  };

  const onPressBiometric = async value => {
    if (value) {
      setShowModal(true);
      setLocalSelection(value);
    } else {
      onPressValue(value);
    }
  };

  const routes = [
    {
      id: 1,
      route: 'Home',
      name: 'Home',
      icon: drawerIcons.drawerHome,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'Home',
    },
    {
      id: 2,
      name: 'My Profile',
      mainParent: 'Tabs',
      stChild: 'ProfileStack',
      ndChild: 'Profile',
      icon: icons.dealerName,
    },
    {
      id: 3,
      name: 'Dealer Account Balance',
      to: 'AccountBalance',
      icon: drawerIcons.drawerAccountBalance,
    },
    {
      id: 4,
      name: 'Pending Orders',
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'PendingOrders',
      icon: drawerIcons.drawerPendingOrders,
    },
    {
      id: 5,
      name: 'Sales Profile',
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'SalesProifle',
      icon: drawerIcons.drawerSales,
    },
    {
      id: 6,
      name: 'Dealer Transfer Price',
      icon: drawerIcons.drawerDpt,
      mainParent: 'Tabs',
      stChild: 'HomeStack',
      ndChild: 'Dtp',
    },
    {
      id: 7,
      url: `https://ffcportal.ffc.com.pk:8881/opendocumentnew/ZPList.jsp?SDIST=${user?.SDIST}`,
      name: 'Product Price List',
      icon: drawerIcons.drawerSales,
    },
    {
      id: 8,
      name: 'Contact Officers',
      to: 'ContactOfficers',
      icon: drawerIcons.drawerContact,
    },
    {
      id: 9,
      mainParent: 'Tabs',
      name: 'Notifications',
      stChild: 'HomeStack',
      ndChild: 'Notifications',
      icon: icons.notification,
    },
    {
      id: 10,
      mainParent: 'Tabs',
      name: 'FFC Fertilizers',
      stChild: 'FertilizerStack',
      ndChild: 'Ffc',
      icon: drawerIcons.drawerFfc,
    },
    {
      id: 11,
      name: 'About App',
      to: 'AboutApp',
      icon: drawerIcons.drawerAbout,
    },
    {
      id: 14,
      name: 'Privacy Policy',
      to: 'PrivacyPolicy',
      icon: drawerIcons.drawerPrivacyPolicy,
    },
    {
      id: 12,
      name: 'Biometric Login',
      to: 'PrivacyPolicy',
      icon: drawerIcons.drawerPrivacyPolicy,
    },
    {
      id: 13,
      name: 'Logout',
      icon: drawerIcons.drawerLogout,
    },
  ];

  const salesRoute = [
    {
      id: 1,
      route: 'Home',
      name: 'Home',
      icon: drawerIcons.drawerHome,
      mainParent: 'SalesOfficerStack',
      stChild: 'SalesOfficerStack',
    },
    {
      id: 2,
      route: 'Home',
      name: 'New Request',
      icon: icons.newRequest,
      mainParent: 'SalesOfficerStack',
      stChild: 'OrderRequests',
      params: {status: '01'},
    },
    {
      id: 3,
      route: 'Home',
      name: 'Approve Request',
      icon: icons.approvedRequest,
      mainParent: 'SalesOfficerStack',
      stChild: 'OrderRequests',
      params: {status: '02'},
    },
    {
      id: 4,
      route: 'Home',
      name: 'Rejected Request',
      icon: icons.rejectedRequest,
      mainParent: 'SalesOfficerStack',
      stChild: 'OrderRequests',
      params: {status: '03'},
    },
    {
      id: 4,
      route: 'Home',
      name: 'Expired Request',
      icon: icons.expire,
      mainParent: 'SalesOfficerStack',
      stChild: 'OrderRequests',
      params: {status: '05'},
    },
    {
      id: 5,
      route: 'Home',
      name: 'Quota Summary By Dealer',
      icon: icons.idCard,
      mainParent: 'SalesOfficerStack',
      stChild: 'ProductWiseQouta',
      params: {type: 'Dealer'},
    },
    {
      id: 5,
      route: 'Home',
      name: 'Quota Summary By Product',
      icon: icons.idCard,
      mainParent: 'SalesOfficerStack',
      stChild: 'ProductWiseQouta',
      params: {type: 'Product'},
    },
    {
      id: 6,
      route: 'Home',
      name: 'Sale Order Journey',
      icon: icons.requestManagement,
      mainParent: 'SalesOfficerStack',
      stChild: 'RequestHistory',
    },
    {
      id: 12,
      name: 'Biometric Login',
      to: 'PrivacyPolicy',
      icon: drawerIcons.drawerPrivacyPolicy,
    },
    {
      id: 13,
      name: 'Logout',
      icon: drawerIcons.drawerLogout,
    },
  ];

  const handleRoutes = useMemo(() => {
    if (user?.type === 'SALES') {
      return salesRoute;
    }
    if (user?.type === 'DEALER') {
      return routes;
    }
    return routes;
  }, [user]);

  const removeUser = () => {
    dispatch(setUser(null));
    dispatch(
      setAllowNavigation({
        So: null,
        SoReq: null,
        TopUp: null,
      }),
    );
  };

  const DrawerContent = ({navigation}) => {
    return (
      <LinearGradient style={styles.container} colors={COLORS.drawerColor}>
        <View style={[styles.row, styles.fixAreaView]}>
          <Image style={styles.logo} source={images.ffcLogoDashed} />
          <TouchableOpacity
            onPress={() => navigation.closeDrawer()}
            style={styles.closeView}>
            <Image style={styles.closeIcon} source={icons.close} />
          </TouchableOpacity>
        </View>
        <View style={styles.marginLeft}>
          <DMSansSemiBold
            style={[styles.dealerName, {fontSize: vh * 1.7}]}
            name={user?.NAME}
          />
          {user?.type === 'DEALER' && user?.Email && (
            <DMSansRegular
              style={[styles.dealerName, {fontSize: vh * 1.7}]}
              name={user?.Email}
            />
          )}
          {user?.type !== 'DEALER' && (
            <DMSansMedium
              style={[
                styles.dealerName,
                {fontSize: vh * 1.7, marginTop: vh * 2},
              ]}
              name={`${user?.DESIG} - ${user?.DIST}`}
            />
          )}
          {user?.type === 'DEALER' && (
            <DMSansRegular
              style={styles.dealerName}
              name={`Dealer Code:${user?.CUSTCODE ?? '--'}`}
            />
          )}
        </View>

        <ScrollView
          contentContainerStyle={styles.contentContainerStyle}
          showsVerticalScrollIndicator={false}>
          {handleRoutes?.length > 0 &&
            handleRoutes?.map((route, index) => (
              <TouchableOpacity
                disabled={route?.id === 12}
                onPress={async () => {
                  if (route?.id === 13) {
                    if (user?.type == 'SALES') {
                      let apiData = {
                        ID: user?.PNO,
                      };
                      const res = await post(endpoints.account.logout, apiData);
                      if (res?.d?.Msg == 'Logout successful!') {
                        removeUser();
                      }
                    } else {
                      removeUser();
                    }
                    return;
                  }
                  if (route?.url) {
                    Linking.openURL(route?.url);
                    return;
                  }
                  if (route?.to) {
                    navigation.navigate(route?.to);
                    return;
                  }
                  if (route?.mainParent && route?.stChild && route?.ndChild) {
                    navigation.navigate(route?.mainParent, {
                      screen: route?.stChild,
                      params: {
                        screen: route?.ndChild,
                      },
                    });
                    return;
                  }
                  if (route?.mainParent && route?.stChild && route?.params) {
                    navigation.navigate(route?.mainParent, {
                      screen: route?.stChild,
                      params: route?.params,
                    });
                    return;
                  }
                  navigation.navigate(route?.mainParent, {
                    screen: route?.stChild,
                  });
                  return;
                }}
                key={index}
                activeOpacity={0.8}
                style={styles.row}>
                <Image style={styles.icon} source={route?.icon} />
                <DMSansSemiBold style={styles.title} name={route?.name} />
                {route?.id === 12 && (
                  <Switch
                    style={
                      Platform.OS == 'ios' && {
                        transform: [{scaleX: 0.5}, {scaleY: 0.5}],
                      }
                    }
                    value={
                      biometrics?.type === user?.type
                        ? biometrics?.isBiometric
                        : false
                    }
                    onValueChange={onPressBiometric}
                    trackColor={{false: '#767577', true: '#81b0ff'}}
                    ios_backgroundColor="#3e3e3e"
                  />
                )}
              </TouchableOpacity>
            ))}
        </ScrollView>
      </LinearGradient>
    );
  };

  const stackToRender = [
    {
      options: {headerShown: false},
      name: 'Tabs',
      component: Tabs,
      type: 'DEALER',
    },
    {
      options: NavigationOptions,
      name: 'AccountBalance',
      component: AccountBalance,
      type: 'DEALER',
    },
    {
      options: NavigationOptions,
      name: 'AboutApp',
      component: AboutApp,
      type: 'DEALER',
    },
    {
      options: NavigationOptions,
      name: 'PrivacyPolicy',
      component: PrivacyPolicy,
      type: 'DEALER',
    },
    {
      options: NavigationOptions,
      name: 'ContactOfficers',
      component: ContactOfficers,
      type: 'DEALER',
    },
    {
      options: {headerShown: false},
      name: 'SalesOfficerStack',
      component: SalesOfficerStack,
      type: 'SALES',
    },
  ];

  const returnStackBasedOnRole = () => {
    if (user?.type === 'SALES') {
      return stackToRender?.filter(stack => stack?.type === 'SALES');
    }
    if (user?.type === 'DEALER') {
      return stackToRender?.filter(stack => stack?.type === 'DEALER');
    }
    return stackToRender;
  };

  if (!user) {
    return null;
  }

  return (
    <Fragment>
      <InactivityHandler timeout={timeOutDuration}>
        <Drawer.Navigator
          drawerContent={DrawerContent}
          screenOptions={{
            drawerPosition: 'right',
            drawerStyle: styles.container,
          }}
          initialRouteName={
            user?.type === 'SALES' ? 'SalesOfficerStack' : 'Tabs'
          }>
          {returnStackBasedOnRole()?.map((stack, index) => (
            <Drawer.Screen
              key={index}
              options={stack?.options}
              component={stack?.component}
              name={stack?.name}
            />
          ))}
          <Drawer.Screen
            options={NavigationOptions}
            component={Pdf}
            name={'Pdf'}
          />
        </Drawer.Navigator>
      </InactivityHandler>

      <ConfimrationModal
        message={
          'Enablement of Biometric will have access to your account are you sure you want to continue ?'
        }
        onPressYes={onPressYes}
        onPressNo={onPressNo}
        show={showModal}
      />
    </Fragment>
  );
};

export default DrawerStack;

const styles = StyleSheet.create({
  drawerContainer: {
    width: '100%',
  },
  contentContainerStyle: {
    paddingBottom: vh * 10,
    paddingHorizontal: vw * 5,
  },
  fixAreaView: {
    marginTop: vh * 5,
    paddingHorizontal: vw * 5,
    justifyContent: 'space-between',
  },
  container: {
    height: vh * 100,
    width: vw * 100,
    paddingBottom: vh * 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 2,
  },
  logo: {
    width: vw * 25,
    height: vh * 5,
    resizeMode: 'contain',
  },
  icon: {
    height: vh * 3.5,
    resizeMode: 'contain',
    width: vw * 7,
  },
  title: {
    marginLeft: vw * 3,
    fontSize: vh * 1.7,
    color: COLORS.drawerItemsColor,
  },
  closeView: {
    alignSelf: 'flex-end',
    height: vw * 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: vw * 10,
  },
  closeIcon: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  nameBreaker: {
    height: vw * 15,
    width: vw * 15,
    borderRadius: (vw * 15) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: COLORS.darkBlue,
    borderWidth: 2,
  },
  innerCircle: {
    width: vw * 12,
    height: vw * 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 12) / 2,
    backgroundColor: COLORS.buttonColor,
  },
  brokenName: {
    color: COLORS.white,
    fontSize: vh * 2,
  },
  marginLeft: {
    marginLeft: vw * 4,
  },
  dealerName: {
    marginTop: vh,
    textAlign: 'left',
    fontSize: vh * 1.6,
    color: COLORS.drawerItemsColor,
  },
});
