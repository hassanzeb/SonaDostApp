import React from 'react';
import {StyleSheet, View, Image} from 'react-native';
import Video from 'react-native-video';
import {images} from '../../assets';

const SplashView = ({navigateToLogin, videoLoading, onLoadVideo}) => {
  return (
    <View style={styles.container}>
      {videoLoading && <Image source={images.splash} style={styles.splash} />}
      <Video
        source={require('../../assets/gif/splash.mp4')}
        style={styles.video}
        onLoadStart={() => {
          onLoadVideo(true);
        }}
        onError={() => navigateToLogin()}
        controls={false}
        onLoad={() => onLoadVideo(false)}
        resizeMode="cover"
        repeat={false}
        paused={false}
        onEnd={() => navigateToLogin()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  video: {flex: 1},
  splash: {position: 'absolute', top: 0, left: 0, right: 0, bottom: 0},
});

export default SplashView;
