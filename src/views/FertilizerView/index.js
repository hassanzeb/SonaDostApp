import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleFertilizerView} from './components';

const FertilizerView = ({data, onPressMenu}) => {
  const renderItem = ({item, index}) => (
    <SingleFertilizerView
      onPress={() => onPressMenu(item?.to)}
      englishName={item?.englishName}
      urduName={item?.urduName}
      productImage={item?.productImage}
      key={index}
    />
  );
  return (
    <View style={styles.container}>
      <FlatList
        numColumns={2}
        contentContainerStyle={styles.paddingView}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        key={'Notifications'}
        data={data}
      />
    </View>
  );
};
export default FertilizerView;
