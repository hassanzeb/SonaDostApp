import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import DMSansRegular from '../DMSansRegular';
import DMSansBold from '../DMSansBold';
import IconButton from '../IconButton';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import {COLORS} from '../../theme/colors';
import {useNavigation} from '@react-navigation/native';

const DescriptionView = ({description, noteDescription, bullets}) => {
  const navigation = useNavigation();
  return (
    <ScrollView
      contentContainerStyle={styles.textScrollView}
      showsVerticalScrollIndicator={false}>
      <DMSansRegular style={styles.pendingOrderText} name={description} />

      {bullets?.length > 0 &&
        bullets?.map((item, index) => (
          <View key={index} style={styles.row}>
            <View style={styles.bullet} />
            <DMSansRegular
              style={[
                styles.pendingOrderText,
                {marginLeft: vw * 3, marginTop: vh * 0.5},
              ]}
              name={item}
            />
          </View>
        ))}
      <DMSansBold style={styles.boldNote} name={'[Note]'} />
      <DMSansRegular
        style={[styles.pendingOrderText, {marginTop: vh * 2}]}
        name={noteDescription}
      />
      <IconButton
        onPress={() => navigation.goBack()}
        containerStyle={styles.button}
        icon={icons.forwardArrow}
        buttonName={'Back'}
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
    marginTop: vh,
  },
  boldNote: {
    textAlign: 'left',
    marginTop: vh * 4,
    fontSize: vh * 2,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  bullet: {
    height: vw,
    width: vw,
    borderRadius: vw / 2,
    backgroundColor: COLORS.black,
  },
  button: {
    width: '100%',
    marginTop: vh * 4,
    height: vh * 6,
    borderRadius: vw * 3,
  },
});
