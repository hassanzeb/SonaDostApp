import React from 'react';
import { View, FlatList } from 'react-native';
import styles from './styles';
import { SingleDetails } from './components';

const HelpDeskView = ({ HelpData, expandedDiv, toggleAccordion }) => {
  const renderItem = ({ item }) => {
    const isExpanded = expandedDiv[item.id];
    return (
      <SingleDetails
        item={item}
        isExpanded={isExpanded}
        toggleAccordion={toggleAccordion}
      />
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={HelpData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default HelpDeskView;
