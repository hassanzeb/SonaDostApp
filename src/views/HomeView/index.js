import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {
  Card,
  DMSansBold,
  DMSansRegular,
  DMSansSemiBold,
} from '../../components';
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
  ccdMenu,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.simpleRow}></View>
      <View style={[styles.simpleRow, styles.topSpace]}>
        {ccdMenu?.map((cardItem, index) => (
          <LinearGradient
            key={index}
            style={styles.cardContainer}
            colors={cardItem?.colors}>
            <Image style={styles.cardIcon} source={cardItem?.icon} />
            <DMSansBold style={styles.cardName} name={cardItem?.name} />
            <DMSansRegular style={styles.cardLabel} name="Available Balance" />
            <DMSansBold style={styles.balanceAmount} name={cardItem?.value} />
          </LinearGradient>
        ))}
      </View>
      <ScrollView
        contentContainerStyle={styles.paddingView}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.row, styles.flexWrapStyle]}>
          {menus?.map((item, index) => {
            return (
              <Card
                colors={COLORS.homeCardGradient}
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
    </View>
  );
};

export default HomeView;
