import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import DMSansSemiBold from '../DMSansSemiBold';
import NotoNastaliqRegular from '../NotoNastaliqRegular';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';

const Card = ({icon, englishName, urduName, onPress, isLinear = false}) => {
  const CardContainer = isLinear ? LinearGradient : View;
  return (
    <CardContainer colors={COLORS.cardColors} style={styles.touchableContainer}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <View style={styles.container}>
          <Image style={styles.mainIcon} source={icon} />
          <DMSansSemiBold style={styles.menuNameEng} name={englishName} />
          <View style={styles.row}>
            <NotoNastaliqRegular style={styles.menuNameUrdu} name={urduName} />
            <Image style={styles.tiltedArrow} source={icons.tiltedArrow} />
          </View>
        </View>
      </TouchableOpacity>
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
    height: vh * 4,
    width: vw * 10,
    resizeMode: 'contain',
  },
  menuNameEng: {
    marginTop: vh,
    fontSize: vh * 1.55,
    textAlign: 'left',
  },
  menuNameUrdu: {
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
});
