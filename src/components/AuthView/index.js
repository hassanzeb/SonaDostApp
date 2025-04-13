import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DMSansRegular, Loading, NotoNastaliqRegular} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons, images} from '../../assets';

const AuthView = ({
  renderView,
  icon,
  heading,
  subheading,
  handlePress,
  buttonText,
  urduText,
  onPressBack,
  loading,
}) => {
  return (
    <View style={styles.container}>
      {typeof onPressBack === 'function' && (
        <View style={styles.navigation}>
          <TouchableOpacity style={styles.navButton} onPress={onPressBack}>
            <Image source={icons.authArrowBack} style={styles.arrow} />
          </TouchableOpacity>
          <Image source={images.sonaDost} style={styles.logo} />
        </View>
      )}
      <View>
        <Image style={styles.image} source={icon} />
        <DMSansRegular name={heading} style={styles.title} />
        <DMSansRegular style={styles.text} name={subheading} />
        <NotoNastaliqRegular name={urduText} style={styles.urduHeader} />
        <View style={styles.renderedItem}>{renderView ?? renderView}</View>
        <LinearGradient
          colors={COLORS.orangeGradient}
          style={styles.buttonGradient}>
          {loading ? (
            <Loading color={COLORS.white} />
          ) : (
            <TouchableOpacity onPress={handlePress} style={styles.button}>
              <DMSansRegular name={buttonText} style={styles.buttonText} />
            </TouchableOpacity>
          )}
        </LinearGradient>
      </View>
    </View>
  );
};

export default AuthView;

const styles = StyleSheet.create({
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  navButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: vw * 3,
    borderColor: COLORS.grey,
    backgroundColor: COLORS.white,
    width: vw * 11,
    height: vw * 11,
  },
  logo: {resizeMode: 'contain', height: vw * 11, width: vw * 11},
  arrow: {resizeMode: 'contain', height: vw * 5, width: vw * 5},
  title: {fontSize: vw * 10, marginBottom: vh * 2, color: COLORS.white},
  text: {fontSize: vw * 4, marginBottom: vh * 1, color: COLORS.white},
  image: {
    height: vw * 25,
    width: vw * 25,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: vh * 2,
    tintColor: COLORS.white,
  },
  buttonGradient: {
    width: vw * 92,
    height: vh * 7,
    borderRadius: vw * 3,
    marginTop: vh * 1.25,
  },
  button: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    alignSelf: 'center',
    fontSize: vw * 5,
    color: COLORS.white,
  },
  urduHeader: {
    textAlign: 'center',
    fontSize: vw * 4,
    marginBottom: vh * 0.5,
    color: COLORS.white,
  },
});
