import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { DMSansSemiBold, DMSansRegular, NotoNastaliqBold } from '../../../components';
import { icons } from '../../../assets';
import { COLORS } from '../../../theme/colors';
import styles from '../styles';

const SingleDetails = ({ title, titleUrdu, description, isExpanded, toggleAccordion, index }) => {
  return (
    <TouchableOpacity onPress={() => toggleAccordion(index, false)}>
      <LinearGradient
        colors={[COLORS.gradientTop, COLORS.gradientBottom]}
        style={styles.accordion}
      >
        <View style={styles.headerRow}>
          <Image source={isExpanded ? icons.minusIcon : icons.plusIcon} style={styles.icon} />
          <DMSansSemiBold style={styles.title} name={title} />
          <NotoNastaliqBold style={styles.titleUrdu} name={titleUrdu} />
        </View>

        {isExpanded && (
          <View style={styles.detailsContainer}>
            <DMSansRegular style={styles.description} name={description} />
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default SingleDetails;