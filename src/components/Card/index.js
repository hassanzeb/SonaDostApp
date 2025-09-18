import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import DMSansSemiBold from '../DMSansSemiBold';
import NotoNastaliqRegular from '../NotoNastaliqRegular';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import Loading from '../Loading';

const Card = ({
  icon,
  englishName,
  urduName,
  onPress,
  isLinear = false,
  isNotification,
  notificationCount,
  notificationLoading,
  colors,
  isNew = false,
}) => {
  const CardContainer = isLinear ? LinearGradient : View;
  return (
    <CardContainer
      colors={colors ? colors : COLORS.cardColors}
      style={styles.touchableContainer}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <View style={styles.container}>
          <View style={styles.imageWrapper}>
            <Image style={styles.mainIcon} source={icon} />
            {isNotification && notificationCount > 0 && (
              <LinearGradient
                colors={COLORS.orangeGradient}
                style={styles.notificationCountView}>
                {notificationLoading ? (
                  <Loading
                    containerStyle={styles.loaderStyle}
                    color={COLORS.white}
                    size="small"
                  />
                ) : (
                  <DMSansSemiBold
                    style={styles.notificationCount}
                    name={notificationCount}
                  />
                )}
              </LinearGradient>
            )}
          </View>
          <DMSansSemiBold style={styles.menuNameEng} name={englishName} />
          <View style={styles.row}>
            <NotoNastaliqRegular style={styles.menuNameUrdu} name={urduName} />
            <Image style={styles.tiltedArrow} source={icons.tiltedArrow} />
          </View>
        </View>
      </TouchableOpacity>
      {isNew && <Image style={styles.newIcon} source={icons.new} />}
    </CardContainer>
  );
};

export default Card;

const styles = StyleSheet.create({
  touchableContainer: {
    width: '47%',
    marginHorizontal: '1.5%',
    marginVertical: vh,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    borderWidth: 1.5,
    borderColor: COLORS.homeBorder,
    borderRadius: vw * 2,
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },

  container: {
    paddingHorizontal: vw * 2,
    paddingTop: vh * 3,
    paddingBottom: vh,
    borderRadius: vw * 4,
  },
  mainIcon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  menuNameEng: {
    marginTop: vh,
    fontSize: vh * 1.45,
    textAlign: 'left',
  },
  menuNameUrdu: {
    width: '85%',
    textAlign: 'left',
    height: vh * 5,
    fontSize: vh * 1.5,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tiltedArrow: {
    height: vh * 2,
    resizeMode: 'contain',
    width: vw * 6,
  },
  imageWrapper: {
    height: vh * 4,
    width: vw * 10,
  },
  notificationCountView: {
    height: vw * 5.5,
    width: vw * 5.5,
    borderRadius: (vw * 5.5) / 2,
    right: -vw,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black,
    position: 'absolute',
  },
  notificationCount: {
    color: COLORS.white,
  },
  loaderStyle: {
    marginTop: 0,
  },
  newIcon: {
    position: 'absolute',
    resizeMode: 'contain',
    height: vh * 2.5,
    width: vw * 15,
    top: -vh * 0.8,
    right: vw * 4,
  },
});
