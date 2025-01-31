import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import DMSansRegular from '../DMSansRegular';
import DMSansBold from '../DMSansBold';
import IconButton from '../IconButton';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import {COLORS} from '../../theme/colors';

const DescriptionView = ({description, noteDescription}) => {
  return (
    <ScrollView
      contentContainerStyle={styles.textScrollView}
      showsVerticalScrollIndicator={false}>
      <DMSansRegular style={styles.pendingOrderText} name={description} />
      <DMSansBold style={styles.boldNote} name={'[Note]'} />
      <DMSansRegular
        style={[styles.pendingOrderText, {marginTop: vh * 2}]}
        name={noteDescription}
      />
      <IconButton
        buttonName={'Back'}
        icon={icons.forwardArrow}
        containerStyle={styles.buttonContainer}
      />
    </ScrollView>
  );
};
export default DescriptionView;

const styles = StyleSheet.create({
  pendingOrderText: {
    fontSize: vh * 2,
    textAlign: 'left',
  },
  textScrollView: {
    paddingVertical: vh * 3,
  },
  buttonContainer: {
    backgroundColor: COLORS.buttonColor,
    width: '100%',
    borderRadius: vw * 4,
    marginTop: vh * 15,
  },
  boldNote: {
    textAlign: 'left',
    marginTop: vh * 4,
    fontSize: vh * 2,
  },
});
