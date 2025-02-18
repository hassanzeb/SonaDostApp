import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {StyleSheet, Image} from 'react-native';
import {icons, tabIcons} from '../../assets';
import {COLORS} from '../../theme/colors';
import {fonts} from '../../assets/fonts';
import {vh, vw} from '../../theme/dimenstion';
import LinearGradient from 'react-native-linear-gradient';
import FertilizerStack from '../FertilizerStack';
import HelpStack from '../HelpStack';
import HomeStack from '../HomeStack';
import ProfileStack from '../ProfileStack';
import DashboardStack from '../DashboardStack';

const Tab = createBottomTabNavigator();

const Tabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeStack"
      screenOptions={{
        tabBarStyle: styles.tabBarStyle,
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        options={{
          tabBarLabel: 'Dashboard',
          tabBarStyle: {
            display: 'none',
          },
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.primary, height: vh * 3.6},
              ]}
              source={tabIcons.dashboard}
            />
          ),

          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.black,
            top: vh,
            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="DashboardStack"
        component={DashboardStack}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'My Profile',
          tabBarStyle: {
            display: 'none',
          },
          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.primary, height: vh * 3.6},
              ]}
              source={icons.dealerName}
            />
          ),

          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.black,
            top: vh,

            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="ProfileStack"
        component={ProfileStack}
      />

      <Tab.Screen
        options={{
          tabBarLabel: '',
          tabBarIcon: () => (
            <LinearGradient
              style={styles.circleView}
              colors={[COLORS.tabGradientTop, COLORS.tabGradientBottom]}>
              <Image style={styles.homeIcon} source={tabIcons.home} />
            </LinearGradient>
          ),
        }}
        name="HomeStack"
        component={HomeStack}
      />

      <Tab.Screen
        options={{
          tabBarLabel: 'Fertilizers',
          tabBarStyle: {
            display: 'none',
          },

          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.primary, height: vh * 3.6},
              ]}
              source={tabIcons.fertilizers}
            />
          ),
          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.black,
            top: vh,
            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="FertilizerStack"
        component={FertilizerStack}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'Help',
          tabBarStyle: {
            display: 'none',
          },

          tabBarIcon: ({focused}) => (
            <Image
              style={[
                styles.tabBarIcon,
                focused && {tintColor: COLORS.primary, height: vh * 3.6},
              ]}
              source={tabIcons.help}
            />
          ),
          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.black,
            top: vh,

            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="HelpStack"
        component={HelpStack}
      />
    </Tab.Navigator>
  );
};
export default Tabs;

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: COLORS.white,
    height: vh * 10,
    borderWidth: 0,
    borderTopLeftRadius: vw * 6,
    borderTopRightRadius: vw * 6,
  },

  tabBarIcon: {
    marginTop: vh,
    height: vh * 2.5,
    width: vw * 10,
    resizeMode: 'contain',
  },
  focusedView: {
    width: vw * 12,
    height: vw * 12,
    borderRadius: (vw * 12) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
  },
  circleView: {
    top: vh * 1.2,
    height: vw * 15,
    width: vw * 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 15) / 2,
  },
  homeIcon: {
    height: vh * 3,
    width: vw * 10,
    resizeMode: 'contain',
  },
});
