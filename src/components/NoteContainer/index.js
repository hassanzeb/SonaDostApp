import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import NotoNastaliqSemiBold from '../NotoNastaliqSemiBold';

const NoteContainer = ({note}) => {
  return (
    <View style={styles.noteView}>
      <NotoNastaliqSemiBold style={styles.urduText} name={note} />
      <Image style={styles.noteIcon} source={icons.note} />
    </View>
  );
};
export default NoteContainer;

const styles = StyleSheet.create({
  noteView: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 3,
    justifyContent: 'flex-end',
    
  },
  noteIcon: {
    width: vw * 8,
    height: vh * 4,
    resizeMode: 'contain',
  },
  urduText: {
    textAlign: 'right',
    width: '90%',
    marginRight: vw,
    fontSize: vh * 1.4,
  },
});
