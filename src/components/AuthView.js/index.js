import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DMSansRegular, NotoNastaliqRegular} from '../../components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';

const AuthView = ({
  renderView,
  icon,
  heading,
  subheading,
  handlePress,
  buttonText,
  urduText,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.navigation}>
        <TouchableOpacity style={styles.navButton} onPress={handlePress}>
          <Image source={icons.authArrowBack} style={styles.arrow} />
        </TouchableOpacity>
      </View>
      <View>
        <Image style={styles.image} source={icon} />
        <DMSansRegular name={heading} style={styles.title} />
        <DMSansRegular style={styles.text} name={subheading} />
        <NotoNastaliqRegular name={urduText} style={styles.urduHeader} />
        {renderView ?? renderView}
        <LinearGradient colors={COLORS.orangeGradient} style={styles.button}>
          <TouchableOpacity onPress={handlePress} style={styles.button}>
            <DMSansRegular name={buttonText} style={styles.buttonText} />
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
};

export default AuthView;

const styles = StyleSheet.create({
  navigation: {justifyContent: 'flex-start', alignItems: 'flex-start'},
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
  arrow: {resizeMode: 'contain', height: vw * 5, width: vw * 5},
  title: {fontSize: vw * 10, marginBottom: vh * 2},
  text: {fontSize: vw * 4, marginBottom: vh * 1},
  image: {
    height: vw * 30,
    width: vw * 30,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: vh * 2,
  },
  button: {
    width: vw * 92,
    height: vh * 7,
    borderRadius: vw * 3,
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
  },
});
