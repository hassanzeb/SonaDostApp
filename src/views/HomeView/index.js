import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {
  Card,
  DMSansBold,
  IconButton,
  NotoNastaliqRegular,
} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';

const HomeView = ({
  menus,
  onPressMenu,
  loading,
  notificationCount,
  ccdMenu,
  onPressIconButton,
  onPressCardMenu,
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.simpleRow, styles.justifyFlexEnd]}>
        <IconButton
          onPress={() => onPressIconButton('TopUpRequest')}
          icon={icons.topupReqIcon}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Top-up\nRequest'}
          containerStyle={styles.buttonContainer}
        />
        <IconButton
          onPress={() => onPressIconButton('CreateSaleOrder')}
          icon={icons.newOrder}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Create Order\nRequest'}
          containerStyle={styles.buttonContainer}
        />
        <IconButton
          onPress={() => onPressIconButton('SalesOrderRequest')}
          icon={icons.requestManagement}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Request\nManagement'}
          containerStyle={styles.buttonContainer}
        />
      </View>
      <View
        activeOpacity={0.8}
        onPress={onPressCardMenu}
        style={[styles.simpleRow, styles.topSpace]}>
        {ccdMenu?.map((cardItem, index) => (
          <LinearGradient
            key={index}
            style={styles.cardContainer}
            colors={cardItem?.colors}>
            <TouchableOpacity activeOpacity={0.8} onPress={onPressCardMenu}>
              <Image style={styles.cardIcon} source={cardItem?.icon} />
              <DMSansBold style={styles.cardName} name={cardItem?.name} />
              <NotoNastaliqRegular
                style={styles.cardLabel}
                name={cardItem?.urduText}
              />
              <DMSansBold
                style={styles.balanceAmount}
                name={cardItem?.value ?? '0'}
              />
            </TouchableOpacity>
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
