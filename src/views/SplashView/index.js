import React from 'react';
import {StyleSheet, View} from 'react-native';
import Video from 'react-native-video';

const SplashView = ({navigateToLogin}) => {
  return (
    <View style={styles.container}>
      <Video
        source={require('../../assets/gif/splash.mp4')}
        style={styles.video}
        onError={() => navigateToLogin()}
        controls={false}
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
