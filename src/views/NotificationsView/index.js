import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {SingleNotificationView} from './components';

const NotificationsView = ({data, onPressMenu}) => {
  const renderItem = ({item, index}) => (
    <SingleNotificationView
      onPress={() => onPressMenu(item?.to)}
      key={index}
      notificaitonNumber={item?.notifNo}
      engTitle={item?.title}
      urduTitle={item?.titleUrdu}
    />
  );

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

export default NotificationsView;
