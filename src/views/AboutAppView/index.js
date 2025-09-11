import React from 'react';
import {Image, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {DMSansBold, DMSansMedium} from '../../components';

const AboutAppView = ({deviceId, version}) => {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={images.sonaDost} />
      <DMSansBold style={styles.sonaDostText} name={'Sona Dost'} />
      {version && (
        <DMSansMedium style={styles.description} name={`Version ${version}`} />
      )}
      <DMSansMedium
        style={styles.description}
        name={'First Release: July, 2021 version: 1.0.11'}
      />

      <DMSansMedium style={styles.description} name={`UUID: ${deviceId}`} />
    </View>
  );
};
export default AboutAppView;
