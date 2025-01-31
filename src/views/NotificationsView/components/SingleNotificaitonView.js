import {Image, View} from 'react-native';
import React from 'react';
import styles from '../styles';
import {
  DMSansMedium,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
} from '../../../components';
import {icons} from '../../../assets';

const SingleNotificationView = ({engTitle, urduTitle, notificaitonNumber}) => {
  return (
    <View style={styles.notificationCard}>
      <View style={styles.leftContainer}>
        <View style={styles.circle}>
          <DMSansSemiBold style={styles.notifNo} name={notificaitonNumber} />
        </View>
        <View style={styles.textContainer}>
          <DMSansMedium style={styles.title} name={engTitle} />
          <NotoNastaliqSemiBold style={styles.titleUrdu} name={urduTitle} />
        </View>
      </View>
      <Image source={icons.tiltedArrow} style={styles.icon} />
    </View>
  );
};

export default SingleNotificationView;
