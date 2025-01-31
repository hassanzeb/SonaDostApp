import React from 'react';
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {fonts} from '../../assets/fonts';
import {icons} from '../../assets';

const InputField = ({containerStyle, secureTextEntry = false}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        secureTextEntry={secureTextEntry}
        placeholder="Enter password"
        style={[styles.inputContainer]}
      />
      <TouchableOpacity activeOpacity={0.8} style={styles.iconView}>
        <Image style={styles.eyeIcon} source={icons.eyeIcon} />
      </TouchableOpacity>
    </View>
  );
};
export default InputField;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: vh * 1.5,
    backgroundColor: COLORS.white,
    height: vh * 6,
    paddingLeft: vw * 3,
    borderRadius: vw * 6,
  },
  inputContainer: {
    width: '80%',
    fontFamily: fonts.DMSans.regular,
    height: '100%',
    color: COLORS.textColor,
    fontSize: vh * 1.6,
  },
  iconView: {
    width: '15%',
    height: '100%',
  },
  eyeIcon: {
    width: '70%',
    resizeMode: 'contain',
    height: '100%',
  },
});
