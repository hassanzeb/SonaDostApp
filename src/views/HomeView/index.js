import React from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './styles';
import {Card, DMSansBold, DMSansMedium} from '../../components';
import {icons, images} from '../../assets';
import {HomeButton} from './components';

const HomeView = ({menus, onPressMenu, onPressDrawerIcon}) => {
  const renderItem = ({item, index}) => (
    <Card
      onPress={() => {
        if (item?.to) {
          onPressMenu(item?.to);
        }
      }}
      urduName={item?.urduNmae}
      englishName={item?.engName}
      icon={item?.icon}
      key={index}
    />
  );
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.homeHeader}
        borderBottomLeftRadius={50}
        source={images.homeHeader}>
        <View style={styles.headerContainer}>
          <View style={styles.row}>
            <Image style={styles.ffcLogo} source={images.ffcLogo} />
            <TouchableOpacity
              onPress={onPressDrawerIcon}
              style={styles.drawerIconContainer}>
              <Image style={styles.drawerIcon} source={icons.drawerIcon} />
            </TouchableOpacity>
          </View>
          <View style={[styles.simpleRow, styles.topSpace]}>
            <View style={styles.circleView}>
              <View style={styles.innerCircleView}>
                <DMSansBold style={styles.shortName} name={'TE'} />
              </View>
            </View>
            <View>
              <DMSansMedium style={styles.welcome} name="Welcome," />
              <DMSansBold
                style={styles.dealerName}
                name={'Tariq Enterprises (1006635)'}
              />
            </View>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.simpleRow, styles.topSpace]}>
            <DMSansMedium
              style={styles.balanceHead}
              name={'Available Balance'}
            />
            <Image style={styles.dropDownArrow} source={icons.dropDownArrow} />
          </TouchableOpacity>
          <DMSansBold style={styles.balanceAmount} name={'PKR 500,000'} />

          <View style={[styles.row, styles.topSpace]}>
            <HomeButton buttonName={'Top-up Balance'} />
            <HomeButton buttonName={'Available Quota'} />
          </View>
        </View>
      </ImageBackground>
      <FlatList
        numColumns={2}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        key={'Notifications'}
        data={menus}
      />
    </View>
  );
};

export default HomeView;
