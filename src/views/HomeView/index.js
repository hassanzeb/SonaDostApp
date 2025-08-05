import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {Card, DMSansBold, IconButton, NotoNastaliqBold} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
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
      <View style={[styles.simpleRow]}>
        <IconButton
          isNew
          onPress={() => onPressIconButton('CreateSaleOrder')}
          icon={icons.newOrder}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Create Order\nRequest'}
          containerStyle={styles.buttonContainer}
          iconStyle={styles.iconStyle}
        />
        <IconButton
          isNew
          onPress={() => onPressIconButton('SalesOrderRequest')}
          icon={icons.requestManagement}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Request\nManagement'}
          Description
          containerStyle={styles.buttonContainer}
          iconStyle={styles.iconStyle}
        />
        <IconButton
          isNew
          onPress={() => onPressIconButton('TopUpRequest')}
          icon={icons.topupReqIcon}
          buttonNameStyle={styles.buttonNameStyle}
          buttonName={'Top-up\nRequest'}
          containerStyle={styles.buttonContainer}
          iconStyle={styles.iconStyle}
        />
      </View>
      <View activeOpacity={0.8} style={[styles.simpleRow, styles.topSpace]}>
        {ccdMenu?.map((cardItem, index) => (
          <LinearGradient
            key={index}
            style={styles.cardContainer}
            colors={cardItem?.colors}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onPressCardMenu(cardItem)}>
              <View style={[styles.simpleRow]}>
                <Image style={styles.cardIcon} source={cardItem?.icon} />
                <DMSansBold style={styles.cardName} name={cardItem?.name} />
              </View>
              <View>
                <NotoNastaliqBold
                  style={styles.cardLabel}
                  name={cardItem?.urduText}
                />
              </View>

              <DMSansBold style={styles.balanceAmount} name={'PKR'} />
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
                onPress={() => onPressMenu(item?.to, item?.url)}
                urduName={item?.urduNmae}
                englishName={item?.engName}
                icon={item?.icon}
                key={index}
                isNew={item?.isNew}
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
