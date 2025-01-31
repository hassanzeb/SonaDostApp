import React from 'react';
import { View, FlatList, Image } from 'react-native';
import styles from './styles';
import { DMSansMedium, DMSansSemiBold, NotoNastaliqSemiBold } from '../../components';
import { icons } from '../../assets';

const NotificationsView = ({ data }) => {
  const renderItem = ({ item }) => (
    <View style={styles.notificationCard}>
      <View style={styles.leftContainer}>
        <View style={styles.circle}>
          <DMSansSemiBold style={styles.notifNo} name={item.NotifNo}/>
        </View>
        <View style={styles.textContainer}>
          <DMSansMedium style={styles.title} name={item.title}/>
          <NotoNastaliqSemiBold style={styles.titleUrdu} name={item.titleUrdu}/>
        </View>
      </View>
      <Image source={icons.tiltedArrow} style={styles.icon} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList data={data} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} />
    </View>
  );
};

export default NotificationsView;
