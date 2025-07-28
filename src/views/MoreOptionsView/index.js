import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {Card} from '../../components';

const MoreOptionView = ({options, onPressMenu}) => {
  const renderItem = ({item, index}) => (
    <Card
      onPress={() =>
        onPressMenu(
          item?.url,
          item?.mainParent,
          item?.stChild,
          item?.ndChild,
          item?.to,
        )
      }
      isNew={item?.isNew}
      urduName={item?.urduName}
      englishName={item?.engName}
      icon={item?.icon}
      key={index}
    />
  );
  return (
    <View style={styles.container}>
      <FlatList
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        key={'MoreOptions'}
        data={options}
      />
    </View>
  );
};
export default MoreOptionView;
