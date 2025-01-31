import React from 'react'
import { View, TouchableOpacity, Image } from 'react-native';
import { DMSansSemiBold, DetailsContainer } from '../../../components';
import { icons } from '../../../assets';
import styles from '../styles';

const SingleView = ({item, isExpanded, details, toggleAccordion }) => {
  return (
    <TouchableOpacity
        onPress={() => toggleAccordion(item.id)}
        style={styles.accordion}>
        <View style={styles.headerRow}>
        <DMSansSemiBold style={styles.title} name={item.title} />
        <Image
            source={isExpanded ? icons.upIcon : icons.downIcon}
            style={styles.icon}
        />
        </View>

        {isExpanded && <DetailsContainer details={details} />}
    </TouchableOpacity>
  )
}

export default SingleView