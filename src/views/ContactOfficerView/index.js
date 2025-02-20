import React from 'react';
import {FlatList, View} from 'react-native';
import styles from './styles';
import {SingleContactOfficerView} from './components';
import {vw} from '../../theme/dimenstion';
import {NoteContainer} from '../../components';

const ContactOfficerView = ({data, onPressItem}) => {
  const renderItem = ({item, index}) => (
    <SingleContactOfficerView
      onPressItem={onPressItem}
      name={item?.name}
      ttile={item?.title}
      cell={item?.cell}
      email={item?.email}
      key={index}
    />
  );
  return (
    <View style={styles.noteContainer}>
      <NoteContainer
        note={
          'کال کرنے کے لیے کال آئیکن پر ٹیپ کریں، پیغام بھیجنے کے لیے میسج آئیکن پر ٹیپ کریں، یا ای میل بھیجنے کے لیے ای میل آئیکن پر ٹیپ کریں۔'
        }
      />
      <View style={styles.container}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.containerPadding}
          key={'contactOfficerDetails'}
          renderItem={renderItem}
          data={data}
        />
      </View>
    </View>
  );
};
export default ContactOfficerView;
