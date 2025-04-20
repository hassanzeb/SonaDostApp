import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {SingleNotificationView} from './components';
import {Loading, NoData} from '../../components';

const NotificationsView = ({data, loading, onPressMenu}) => {
  const renderItem = ({item, index}) => (
    <SingleNotificationView
      onPress={() => onPressMenu(item?.to)}
      key={index}
      notificaitonNumber={item?.NOTIFCOUNT}
      engTitle={item?.TILETITLE}
      urduTitle={item?.SUBTITLE}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.ROWID.toString()}
        renderItem={renderItem}
        ListFooterComponent={loading && Loading}
        ListEmptyComponent={!loading && NoData}
      />
    </View>
  );
};

export default NotificationsView;
