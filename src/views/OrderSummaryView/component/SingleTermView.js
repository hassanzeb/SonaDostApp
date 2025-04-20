import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {DMSansSemiBold} from '../../../components';

const SingleTermView = ({name, onPressTerm, term}) => {
  return (
    <TouchableOpacity
      onPress={onPressTerm}
      activeOpacity={0.8}
      style={[styles.container]}>
      <DMSansSemiBold
        style={[styles.name]}
        name={term + ' -- ' + name ?? '--'}
      />
    </TouchableOpacity>
  );
};

export default SingleTermView;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: vh * 1.5,
    borderWidth: 1,
    paddingHorizontal: vw * 2,
    borderColor: COLORS.borderColor,
    backgroundColor: COLORS.white,
  },
  name: {
    textAlign: 'left',
    color: COLORS.textColor,
    fontSize: vh * 1.5,
  },
});
