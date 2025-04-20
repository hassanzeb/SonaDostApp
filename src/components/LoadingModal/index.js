import React from 'react';
import {Modal, StyleSheet, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import Loading from '../Loading';

const LoadingModal = ({show = false}) => {
  return (
    <Modal transparent statusBarTranslucent visible={show}>
      <View style={styles.container}>
        <Loading size="large" color={COLORS.white} />
      </View>
    </Modal>
  );
};
export default LoadingModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black + '99',
  },
});
