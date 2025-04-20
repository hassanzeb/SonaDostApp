import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {SingleDetails} from './components';

const HelpDeskView = ({data, onPressHelpIcon}) => {
  const renderItem = ({item, index}) => {
    return (
      <SingleDetails
        onPress={() => onPressHelpIcon(item?.to)}
        title={item?.title}
        titleUrdu={item?.titleUrdu}
        key={index}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default HelpDeskView;
