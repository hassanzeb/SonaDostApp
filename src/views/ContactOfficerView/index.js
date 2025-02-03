import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleContactOfficerView} from './components';
import {vw} from '../../theme/dimenstion';

const ContactOfficerView = ({data}) => {
  const renderItem = ({item, index}) => (
    <SingleContactOfficerView
      name={item?.name}
      ttile={item?.title}
      cell={item?.cell}
      email={item?.email}
      key={index}
    />
  );
  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.containerPadding}
        key={'contactOfficerDetails'}
        renderItem={renderItem}
        data={data}
      />
    </View>
  );
};
export default ContactOfficerView;
