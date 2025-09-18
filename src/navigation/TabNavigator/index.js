/* eslint-disable react/no-unstable-nested-components */
import {
  createBottomTabNavigator,
  BottomTabBar,
} from '@react-navigation/bottom-tabs';
import React from 'react';
import {StyleSheet, Image, Platform} from 'react-native';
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
import {SafeAreaView} from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const Tabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeStack"
      tabBar={props => (
        <SafeAreaView edges={[Platform.OS === 'android' && 'bottom']}>
          <BottomTabBar {...props} />
        </SafeAreaView>
      )}
      screenOptions={{
        tabBarStyle: styles.tabBarStyle,
        headerShown: false,
        unmountOnBlur: true,
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        options={{
          tabBarLabel: 'Stats',
          tabBarIcon: ({focused}) => (
            <Image
              style={[styles.tabBarIcon, focused && {height: vh * 3.6}]}
              source={tabIcons.dashboard}
            />
          ),
          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.white,
            bottom: vh * 0.5,
            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="DashboardStack"
        component={DashboardStack}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'My Profile',
          tabBarIcon: ({focused}) => (
            <Image
              style={[styles.tabBarIcon, focused && {height: vh * 3.6}]}
              source={icons.dealerName}
            />
          ),

          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.white,
            bottom: vh * 0.5,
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
          tabBarIcon: ({focused}) => (
            <Image
              style={[styles.tabBarIcon, focused && {height: vh * 3.6}]}
              source={tabIcons.fertilizers}
            />
          ),
          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.white,
            bottom: vh * 0.5,
            fontFamily: fonts.DMSans.bold,
          },
        }}
        name="FertilizerStack"
        component={FertilizerStack}
      />
      <Tab.Screen
        options={{
          tabBarLabel: 'Help',

          tabBarIcon: ({focused}) => (
            <Image
              style={[styles.tabBarIcon, focused && {height: vh * 3.6}]}
              source={tabIcons.help}
            />
          ),
          tabBarLabelStyle: {
            fontSize: vh * 1.3,
            color: COLORS.white,
            bottom: vh * 0.5,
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
    backgroundColor: COLORS.homeHeaderColor,
    height: vh * 10,
    borderWidth: 0,
    borderTopLeftRadius: vw * 5,
    borderTopRightRadius: vw * 5,
    paddingBottom: vh * 1.5,
  },
  tabBarIcon: {
    tintColor: COLORS.white,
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
