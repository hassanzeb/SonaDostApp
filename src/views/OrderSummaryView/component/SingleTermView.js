import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansRegular} from '../../../components';

const SingleTermView = ({name, selectedTerm, onPressTerm, term}) => {
  return (
    <TouchableOpacity
      onPress={onPressTerm}
      activeOpacity={0.8}
      style={[
        styles.container,
        {
          backgroundColor:
            selectedTerm?.Pay_Term === term ? COLORS.orange : COLORS.white,
        },
      ]}>
      <DMSansRegular
        style={[
          styles.name,
          {
            color:
              selectedTerm?.Pay_Term === term ? COLORS.white : COLORS.black,
          },
        ]}
        name={name ?? '--'}
      />
    </TouchableOpacity>
  );
};

export default SingleTermView;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 2,
    width: '32%',
    marginLeft: '1%',
    marginTop: vh,
    paddingVertical: vh * 1.5,
    borderRadius: vw * 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: COLORS.white,
  },
  name: {
    textAlign: 'left',
    color: COLORS.textColor,
    fontSize: vh * 1.5,
  },
});
