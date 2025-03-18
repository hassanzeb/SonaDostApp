import React, {useEffect} from 'react';
import {Image} from 'react-native';
import {images} from '../../assets';
import {vh, vw} from '../../theme/dimenstion';

const Splash = ({navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('AuthStack');
    }, 4000);
  }, []);
  return (
    <Image style={{height: vh * 100, width: vw * 100}} source={images.splash} />
  );
};

export default Splash;
