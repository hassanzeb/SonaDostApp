import React from 'react';
import {Modal, StyleSheet} from 'react-native';
import LottieView from 'lottie-react-native';
import {COLORS} from '../../theme/colors';
const LottieLoader = ({show = true}) => {
  return (
    <Modal
      style={styles.container}
      visible={show}
      transparent
      statusBarTranslucent>
      <LottieView
        autoPlay
        style={styles.container}
        source={require('../../assets/lottie/ffc-loading.json')}
      />
    </Modal>
  );
};
export default LottieLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black + '88',
  },
});
