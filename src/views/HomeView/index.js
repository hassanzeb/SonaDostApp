import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {Card, DMSansBold} from '../../components';
import {icons, images} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import SemiCircularWidget from '../../components/SemiCircleGraph';
import {vh} from '../../theme/dimenstion';

const HomeView = ({
  menus,
  onPressMenu,
  onPressDrawerIcon,
  onPressNotification,
  loading,
  notificationCount,
}) => {
  return (
    <LinearGradient style={styles.container} colors={COLORS.homeScreen}>
      <View style={styles.row}>
        <View style={styles.simpleRow}>
          <Image style={styles.sonaDost} source={images.sonaDost} />
          <DMSansBold style={styles.sonaDostHeading} name={'Sona Dost'} />
        </View>
        <View style={styles.simpleRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPressNotification}
            style={styles.circleView}>
            <Image style={styles.circleIcon} source={icons.notifications} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPressDrawerIcon}
            style={styles.circleView}>
            <Image style={styles.circleIcon} source={icons.drawer} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.paddingView}
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        <SemiCircularWidget
          onPress={(route, params) => onPressMenu(route, null, params)}
        />
        <View style={[styles.row, styles.flexWrapStyle]}>
          {menus?.map((item, index) => {
            return (
              <Card
                isLinear
                onPress={() => onPressMenu(item?.to, item?.url)}
                urduName={item?.urduNmae}
                englishName={item?.engName}
                icon={item?.icon}
                key={index}
                isNotification={item?.isNotification}
                notificationCount={notificationCount}
                notificationLoading={loading}
              />
            );
          })}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default HomeView;
