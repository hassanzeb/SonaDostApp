import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import DMSansMedium from '../DMSansMedium';
import DMSansBold from '../DMSansBold';
import {images} from '../../assets';

const TwoScreensHeader = () => {
  return (
    <>
      <View style={styles.row}>
        <Image style={styles.ffcLogo} source={images.logo2} />
        <Image style={styles.sonaLogo} source={images.sonaDost} />
      </View>
      <DMSansMedium
        style={styles.ffcHeading}
        name={'Fauji Fertilizer Company Limited'}
      />
      <DMSansBold style={styles.sonaDostHeading} name="Sona Dost" />
      <DMSansMedium style={styles.version} name={'Version 2.0'} />
    </>
  );
};

export default TwoScreensHeader;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    width: '100%',
    marginTop: vh * 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ffcLogo: {
    height: vh * 6,
    width: vw * 30,
    resizeMode: 'contain',
  },
  sonaLogo: {
    width: vw * 13,
    height: vh * 6,
    resizeMode: 'contain',
  },
  ffcHeading: {
    textAlign: 'left',
    color: COLORS.white,
    fontSize: vh * 1.8,
    marginTop: vh * 2,
  },
  sonaDostHeading: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vh * 3,
    color: COLORS.white,
  },
  version: {
    textAlign: 'left',
    marginTop: vh,
    fontSize: vh * 1.7,
    color: COLORS.white,
  },
});
