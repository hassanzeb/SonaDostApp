import {createDrawerNavigator} from '@react-navigation/drawer';
import {
  StyleSheet,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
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
} from '../../components';
const DrawerStack = () => {
  const Drawer = createDrawerNavigator();

  const routes = [
    {id: 1, route: 'Home', name: 'Home', icon: drawerIcons.drawerHome},
    {
      id: 2,
      name: 'My Profile',
      icon: icons.dealerName,
    },
    {
      id: 3,
      name: 'Dealer Account Balance',
      icon: drawerIcons.drawerAccountBalance,
    },
    {
      id: 4,
      name: 'Pending Orders',
      icon: drawerIcons.drawerPendingOrders,
    },
    {
      id: 5,
      name: 'Sales Profile',
      icon: drawerIcons.drawerSales,
    },
    {
      id: 6,
      name: 'Dealer Transfer Price',
      icon: drawerIcons.drawerDpt,
    },
    {
      id: 7,
      name: 'Product Price List',
      icon: drawerIcons.drawerSales,
    },
    {
      id: 8,
      name: 'Contact Officers',
      icon: drawerIcons.drawerContact,
    },
    {
      id: 9,
      name: 'Notification',
      icon: icons.notification,
    },
    {
      id: 10,
      name: 'FFC Fertilizers',
      icon: drawerIcons.drawerFfc,
    },
    {
      id: 10,
      name: 'About App',
      icon: drawerIcons.drawerAbout,
    },
    {
      id: 11,
      name: 'Privacy Policy',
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
          {routes?.map(route => (
            <TouchableOpacity activeOpacity={0.8} style={styles.row}>
              <Image style={styles.icon} source={route?.icon} />
              <DMSansSemiBold style={styles.title} name={route?.name} />
            </TouchableOpacity>
          ))}
          <View style={styles.row}>
            <View style={styles.nameBreaker}>
              <View style={styles.innerCircle}>
                <DMSansBold style={styles.brokenName} name={'TE'} />
              </View>
            </View>
            <View style={styles.marginLeft}>
              <DMSansMedium
                style={[styles.dealerName, {fontSize: vh * 1.7}]}
                name={'Tariq Enterprises'}
              />
              <DMSansRegular
                style={styles.dealerName}
                name={'Dealer Code: 1006635'}
              />
            </View>
          </View>
          <TouchableOpacity activeOpacity={0.8} style={styles.row}>
            <Image style={styles.icon} source={drawerIcons.drawerLogout} />
            <DMSansSemiBold style={styles.title} name={'Logout'} />
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    );
  };

  return (
    <Drawer.Navigator
      drawerContent={DrawerContent}
      screenOptions={{
        drawerStyle: styles.container,
        headerShown: false,
      }}
      initialRouteName="Tabs">
      <Drawer.Screen component={Tabs} name="Tabs" />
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
    width: vw * 80,
    borderTopRightRadius: vw * 10,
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
    fontSize: vh * 2.2,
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
