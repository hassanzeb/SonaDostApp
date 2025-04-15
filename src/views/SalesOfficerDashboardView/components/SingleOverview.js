import React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import styles from '../styles';
import {DMSansMedium, DMSansRegular, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';

const SingleOverview = ({
  title,
  value,
  percentage,
  duration,
  icon,
  onPress,
  showCount = true,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View>
        {showCount && (
          <DMSansSemiBold
            style={styles.value}
            name={value ? value?.toString() : '0'}
          />
        )}
        <DMSansMedium style={styles.title} name={title} />
        {percentage && (
          <View style={styles.row}>
            <Image source={icons.arrowTiltedDown} style={styles.arrowIcon} />
            <DMSansRegular style={styles.percentage} name={`${percentage}%`} />
            <DMSansRegular name={duration} />
          </View>
        )}
      </View>
      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.icon} />
      </View>
    </TouchableOpacity>
  );
};

export default SingleOverview;
