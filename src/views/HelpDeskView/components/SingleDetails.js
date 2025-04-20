import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {DMSansSemiBold, NotoNastaliqBold} from '../../../components';
import {COLORS} from '../../../theme/colors';
import styles from '../styles';

const SingleDetails = ({title, titleUrdu, onPress}) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <LinearGradient
        colors={[COLORS.gradientTop, COLORS.gradientBottom]}
        style={styles.accordion}>
        <View style={styles.headerRow}>
          <DMSansSemiBold style={styles.title} name={title} />
          <NotoNastaliqBold style={styles.titleUrdu} name={titleUrdu} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default SingleDetails;
