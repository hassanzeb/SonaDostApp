import React from 'react';
import { View, FlatList } from 'react-native';
import styles from './styles';
import { SingleDetails } from './components';

const HelpDeskView = ({ HelpData, toggleAccordion }) => {
  const renderItem = ({ item, index }) => {
    return (
      <SingleDetails
        title={item?.title}
        titleUrdu={item?.titleUrdu}
        description={item?.description}
        isExpanded={item?.isOpen}
        index={index}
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