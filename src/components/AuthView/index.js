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
  onPressRole,
  selectedRole,
  showOnlyLogo = false,
  showTintOnLogo = true,
  disableLogin,
  isDealerExistOnThisDevice,
}) => {
  return (
    <View style={styles.container}>
      {typeof onPressBack === 'function' && (
        <View style={styles.navigation}>
          <TouchableOpacity style={styles.navButton} onPress={onPressBack}>
            <Image source={icons.authArrowBack} style={styles.arrow} />
          </TouchableOpacity>
          {showOnlyLogo && (
            <Image source={images.sonaDost} style={styles.logo} />
          )}
        </View>
      )}
      <View>
        {selectedRole && (
          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => onPressRole('dealer')}
              style={[
                styles.singleTab,
                {
                  backgroundColor:
                    selectedRole == 'dealer' ? COLORS.orange : COLORS.white,
                },
              ]}>
              <DMSansRegular
                style={[
                  styles.tabText,
                  {
                    color:
                      selectedRole == 'dealer' ? COLORS.white : COLORS.black,
                  },
                ]}
                name={'Dealer'}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressRole('salesOfficer')}
              style={[
                styles.singleTab,
                {
                  backgroundColor:
                    selectedRole === 'salesOfficer'
                      ? COLORS.orange
                      : COLORS.white,
                },
              ]}>
              <DMSansRegular
                style={[
                  styles.tabText,
                  {
                    color:
                      selectedRole === 'salesOfficer'
                        ? COLORS.white
                        : COLORS.black,
                  },
                ]}
                name={'Sales Officer'}
              />
            </TouchableOpacity>
          </View>
        )}
        <Image
          style={[styles.image, showTintOnLogo && {tintColor: COLORS.white}]}
          source={icon}
        />
        <DMSansRegular name={heading} style={styles.title} />
        <DMSansRegular style={styles.text} name={subheading} />
        <NotoNastaliqRegular name={urduText} style={styles.urduHeader} />
        <View style={styles.renderedItem}>{renderView ?? renderView}</View>
        <LinearGradient
          colors={
            disableLogin ||
            (selectedRole == 'dealer' && !isDealerExistOnThisDevice)
              ? [COLORS.grey, COLORS.grey]
              : COLORS.orangeGradient
          }
          style={styles.buttonGradient}>
          {loading ? (
            <Loading color={COLORS.white} />
          ) : (
            <TouchableOpacity
              disabled={
                disableLogin ||
                (selectedRole == 'dealer' && !isDealerExistOnThisDevice)
              }
              onPress={() => handlePress()}
              style={styles.button}>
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
  container: {
    marginVertical: vh,
  },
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
  logo: {
    resizeMode: 'contain',
    height: vw * 11,
    width: vw * 11,
    flexDirection: 'row',
    alignSelf: 'flex-end',
  },
  arrow: {
    resizeMode: 'contain',
    height: vw * 5,
    width: vw * 5,
  },
  title: {
    fontSize: vw * 10,
    marginBottom: vh * 2,
    color: COLORS.white,
  },
  text: {
    fontSize: vw * 4,
    marginBottom: vh * 1,
    color: COLORS.white,
  },
  image: {
    height: vw * 25,
    width: vw * 25,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: vh * 2,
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderRadius: vw * 7,
    marginTop: vh * 2,
  },
  singleTab: {
    width: '48%',
    marginRight: '2%',
    borderRadius: vw * 7,
    backgroundColor: COLORS.white,
    paddingVertical: vh * 1.4,
  },
  tabText: {
    fontSize: vh * 1.6,
  },
});
