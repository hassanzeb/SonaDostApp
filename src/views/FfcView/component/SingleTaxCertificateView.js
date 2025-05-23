import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {icons} from '../../../assets';
import {DMSansMedium, DMSansRegular} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';

const SingleTaxCertificateView = ({data, onPressLink}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPressLink}
      style={styles.item}>
      <Image source={icons.download} style={styles.icon}/>
      <View style={styles.textContainer}>
        <DMSansMedium name="Validity:" style={styles.text} />
        <DMSansRegular name={data} style={styles.text} />
      </View>
    </TouchableOpacity>
  );
};

export default SingleTaxCertificateView;

const styles = StyleSheet.create({
  item: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.black + 22,
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 2,
    borderRadius: vw * 4,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: vw * 2,
    marginBottom: vh,
  },
  textContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  text: {
    fontSize: vw * 4,
  },
  icon:{
    width: vw * 7,
    height: vh * 2.5,
    objectFit: 'contain'
  },
});
