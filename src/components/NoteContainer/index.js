import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import NotoNastaliqSemiBold from '../NotoNastaliqSemiBold';

const NoteContainer = ({note, onPressCall, textStyle}) => {
  return (
    <View style={styles.noteView}>
      {onPressCall && (
        <TouchableOpacity onPress={onPressCall} style={styles.iconContainer}>
          <Image style={styles.callIcon} source={icons.call} />
        </TouchableOpacity>
      )}
      <NotoNastaliqSemiBold style={[styles.urduText, textStyle]} name={note} />
      <Image style={styles.noteIcon} source={icons.note} />
    </View>
  );
};
export default NoteContainer;

const styles = StyleSheet.create({
  noteView: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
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
    height: vh * 5,
    width: '90%',
    textAlign: 'right',
    marginRight: vw,
    fontSize: vh * 1.4,
  },
  iconContainer: {
    height: vh * 4,
    width: vw * 38,
    top: vh * 0.5,
  },
  callIcon: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
});
