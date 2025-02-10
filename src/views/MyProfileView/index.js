import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleProfileView} from './components';

const MyProfileView = ({data}) => {
  const renderItem = ({item, index}) => (
    <SingleProfileView
      value={item?.value}
      label={item?.label}
      key={index}
      icon={item?.icon}
    />
  );
  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        key={'profile'}
        data={data}
      />
    </View>
  );
};
export default MyProfileView;
