import React from 'react';
import {StyleSheet, TouchableOpacity, Image, View} from 'react-native';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {DMSansBold, NotoNastaliqBold} from '../../../components';
import {icons} from '../../../assets';

const SingleFertilizerView = ({
  onPress,
  productImage,
  englishName,
  urduName,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.container}>
      <Image style={styles.productImage} source={productImage} />
      <DMSansBold style={styles.englishName} name={englishName} />
      <NotoNastaliqBold style={styles.urduName} name={urduName} />
      <Image style={styles.arrowNext} source={icons.arrowNext} />
    </TouchableOpacity>
  );
};
export default SingleFertilizerView;

const styles = StyleSheet.create({
  container: {
    width: vw * 43,
    borderRadius: vw,
    marginRight: vw * 5,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    paddingVertical: vh * 2,
    marginBottom: vh,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  subContainer: {
    borderRadius: vw * 10,
  },
  productImage: {
    height: vh * 12,
    width: '90%',
    resizeMode: 'contain',
  },
  englishName: {
    fontSize: vh * 2,
    marginTop: vh,
    fontSize: vh * 1.5,
  },
  urduName: {
    fontSize: vh * 1.5,
  },
  arrowNext: {
    height: vh * 1.7,
    resizeMode: 'contain',
    alignSelf: 'center',
    width: vw * 10,
  },
});
