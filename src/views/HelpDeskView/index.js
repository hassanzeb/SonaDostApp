import React from 'react';
import { View, FlatList, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import { DMSansSemiBold, DMSansRegular, NotoNastaliqBold } from '../../components';
import { icons } from '../../assets';

const HelpDeskView = ({ HelpData, expandedDiv, toggleAccordion }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={HelpData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isExpanded = expandedDiv.includes(item.id);
          return (
            <TouchableOpacity onPress={() => toggleAccordion(item.id)}>
              <LinearGradient
                colors={['#E2E8EB', '#E2E8EB00']} 
                style={styles.accordion}
              >
                <View style={styles.headerRow}>
                  <Image source={isExpanded ? icons.minusIcon : icons.plusIcon} style={styles.icon} />
                  <DMSansSemiBold style={styles.title} name={item.title} />
                  <NotoNastaliqBold style={styles.titleUrdu} name={item.titleUrdu} />
                </View>

                {isExpanded && (
                  <View style={styles.detailsContainer}>
                    <DMSansRegular style={styles.description} name={item.description} />
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default HelpDeskView;
