import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleProfileView} from './components';
import {Loading, NoData, NoteContainer} from '../../components';

const MyProfileView = ({data, loading, onPressCall}) => {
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
      <NoteContainer
        onPressCall={onPressCall}
        containerStyle={styles.noteContainer}
        note={'بنیادی معلومات میں تبدیلی کے لیے افسر سے رابطہ کریں'}
      />
      <FlatList
        showsVerticalScrollIndicator={false}
        renderItem={!loading && renderItem}
        key={'profile'}
        contentContainerStyle={styles.paddingView}
        data={data}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
      />
    </View>
  );
};
export default MyProfileView;
