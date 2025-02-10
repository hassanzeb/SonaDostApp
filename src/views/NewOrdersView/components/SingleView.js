import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import {
  DMSansSemiBold,
  DMSansBold,
  DMSansMedium,
  DetailsContainer,
} from '../../../components';
import {icons} from '../../../assets';
import styles from '../styles';

const SingleView = ({item, isExpanded, index, details, toggleAccordion}) => {
  return (
    <TouchableOpacity
      onPress={() => toggleAccordion(item.id)}
      style={styles.accordion}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <DMSansSemiBold style={styles.serialNumber} name={`${index + 1}.`} />
          <DMSansSemiBold style={styles.title} name="Sales Order" />
        </View>
        <Image
          source={isExpanded ? icons.upIcon : icons.downIcon}
          style={styles.icon}
        />
      </View>
      {!isExpanded && (
        <>
          <DMSansMedium style={styles.description} name={item.description} />
          <View style={styles.footerRow}>
            <DMSansBold style={styles.footerText} name={`Read: ${item.read}`} />
            <DMSansBold
              style={styles.footerText}
              name={`Issued Date: ${item.issuedDate}`}
            />
          </View>
        </>
      )}
      {isExpanded && (
        <DetailsContainer
          details={details}
          totalPendingIcon={icons.tickCircle}
        />
      )}
    </TouchableOpacity>
  );
};

export default SingleView;
