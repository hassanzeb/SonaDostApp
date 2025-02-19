import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleProfileView} from './components';
import {Loading} from '../../components';

const MyProfileView = ({data, loading}) => {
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
        renderItem={!loading && renderItem}
        key={'profile'}
        data={data}
        ListFooterComponent={loading && Loading}
      />
    </View>
  );
};
export default MyProfileView;
