import React from 'react';
import {Image, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {DMSansBold, DMSansMedium, DMSansRegular} from '../../components';

const AboutAppView = () => {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={images.sonaDost} />
      <DMSansBold style={styles.sonaDostText} name={'Sona Dost'} />
      <DMSansMedium style={styles.description} name={'Version 2.0'} />
      <DMSansMedium
        style={styles.description}
        name={'First Release: July, 2021 version: 1.0.11'}
      />
      <DMSansMedium
        style={styles.description}
        name={'Version 2.0.7 (July, 2022)'}
      />
      <DMSansMedium
        style={styles.description}
        name={'Version 2.0.13 (December, 2024)'}
      />
      <DMSansMedium style={styles.description} name={'UUID: 41c19ba34371b8d'} />
    </View>
  );
};
export default AboutAppView;
