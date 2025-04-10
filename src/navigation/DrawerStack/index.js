import {createDrawerNavigator} from '@react-navigation/drawer';
import {
  StyleSheet,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {drawerIcons, icons, images} from '../../assets';
import Tabs from '../TabNavigator';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {
  DMSansBold,
  DMSansMedium,
  DMSansRegular,
  DMSansSemiBold,
  ErrorModal,
} from '../../components';
import NavigationOptions from '../NavigationOptions';
import AccountBalance from '../../screens/AccountBalance';
import AboutApp from '../../screens/AboutApp';
import PrivacyPolicy from '../../screens/PrivacyPolicy';
import ContactOfficers from '../../screens/ContactOfficers';
import {useDispatch, useSelector} from 'react-redux';
import {getInitials} from '../../utils';
import SalesOfficerStack from '../SalesOfficerStack';
import {setUser} from '../../redux/authSlice';
const DrawerStack = () => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const Drawer = createDrawerNavigator();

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
      id: 10,
      name: 'About App',
      to: 'AboutApp',
      icon: drawerIcons.drawerAbout,
    },
    {
      id: 11,
      name: 'Privacy Policy',
      to: 'PrivacyPolicy',
      icon: drawerIcons.drawerPrivacyPolicy,
    },
  ];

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
        <ScrollView
          contentContainerStyle={styles.contentContainerStyle}
          showsVerticalScrollIndicator={false}>
          {routes?.length > 0 &&
            routes?.map((route, index) => (
              <TouchableOpacity
                onPress={() => {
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
              </TouchableOpacity>
            ))}

          <View style={styles.row}>
            <View style={styles.nameBreaker}>
              <View style={styles.innerCircle}>
                <DMSansBold
                  style={styles.brokenName}
                  name={user?.NAME ? getInitials(user?.NAME) : '--'}
                />
              </View>
            </View>
            <View style={styles.marginLeft}>
              <DMSansMedium
                style={[styles.dealerName, {fontSize: vh * 1.7}]}
                name={user?.NAME ?? '--'}
              />
              <DMSansRegular
                style={styles.dealerName}
                name={`Dealer Code:${user?.CUSTCODE ?? '--'}`}
              />
            </View>
          </View>
          <TouchableOpacity
            onPress={() => {
              dispatch(setUser(null));
            }}
            activeOpacity={0.8}
            style={styles.row}>
            <Image style={styles.icon} source={drawerIcons.drawerLogout} />
            <DMSansSemiBold style={styles.title} name={'Logout'} />
          </TouchableOpacity>
        </ScrollView>
        <ErrorModal />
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
    if (user?.TYPE === 'SALES') {
      return stackToRender?.filter(stack => stack?.type == 'SALES');
    }
    if (user?.TYPE === 'DEALER') {
      return stackToRender?.filter(stack => stack?.type == 'DEALER');
    }
    return stackToRender;
  };

  return (
    <Drawer.Navigator
      drawerContent={DrawerContent}
      screenOptions={{
        drawerPosition: 'right',
        drawerStyle: styles.container,
      }}
      initialRouteName={user?.TYPE == 'SALES' ? 'SalesOfficerStack' : 'Tabs'}>
      {returnStackBasedOnRole()?.map((stack, index) => (
        <Drawer.Screen
          key={index}
          options={stack?.options}
          component={stack?.component}
          name={stack?.name}
        />
      ))}
    </Drawer.Navigator>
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
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 2.5,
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
    textAlign: 'left',
    fontSize: vh * 1.6,
    color: COLORS.drawerItemsColor,
  },
});
