import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles';
import { DMSansBold, DMSansMedium, DMSansRegular, DMSansSemiBold } from '../../../components';
import { icons } from '../../../assets';

const SingleOverview = ({ title, value, percentage, duration, icon }) => {
  return (
    <View style={styles.card}>
      <View>
      {value && <DMSansSemiBold style={styles.value} name={value.toString()} /> }
        <DMSansMedium style={styles.title} name={title} />
      {percentage && 
        <View style={styles.row}>
          <Image source={icons.arrowTiltedDown} style={styles.arrowIcon} />
          <DMSansRegular style={styles.percentage} name={`${percentage}%`} />
          <DMSansRegular name={duration} />
        </View>
      }      
      </View>
      <View style={styles.iconContainer}>
      <Image source={icon} style={styles.icon} />
      </View>
    </View>
  );
};

export default SingleOverview;
