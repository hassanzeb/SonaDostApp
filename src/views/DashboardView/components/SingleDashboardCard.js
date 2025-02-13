import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {DMSansBold, DMSansRegular, DMSansSemiBold} from '../../../components';
import styles from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../../theme/colors';

const SingleDashboardCard = ({
  count,
  label,
  description,
  showUnit,
  onPress,
}) => {
  return (
    <LinearGradient
      colors={[COLORS.white, COLORS.gradientTop]}
      style={styles.accordion}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={styles.tocuhableContainer}>
        <View style={styles.countContainer}>
          <DMSansBold style={styles.count} name={count} />
          {showUnit && <DMSansBold style={styles.unit} name="MT" />}
        </View>
        <DMSansSemiBold style={styles.label} name={label} />
        {description && (
          <DMSansRegular style={styles.description} name={description} />
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default SingleDashboardCard;
