import React, {useState} from 'react';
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
import DMSansRegular from '../DMSansRegular';

const InputField = ({
  containerStyle,
  secureTextEntry = false,
  inputLabel,
  setIcon = null,
  placeholder,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const Wrapper = secureTextEntry ? TouchableOpacity : View;
  const passwordIcon = showPassword ? icons.eyeIcon : icons.eyeIcon;
  return (
    <View
      style={[
        styles.container,
        containerStyle,
        disabled && {backgroundColor: COLORS.grey},
      ]}>
      <View style={styles.textcontainer}>
        <DMSansRegular name={inputLabel} style={styles.label} />
        <TextInput
          secureTextEntry={showPassword ? secureTextEntry : false}
          placeholder={placeholder}
          style={[styles.inputContainer]}
          editable={!disabled}
        />
      </View>
      {(setIcon || secureTextEntry) && (
        <Wrapper
          onPress={() => setShowPassword(!showPassword)}
          activeOpacity={0.8}
          style={styles.iconView}>
          <Image
            style={styles.eyeIcon}
            source={secureTextEntry ? passwordIcon : setIcon}
          />
        </Wrapper>
      )}
    </View>
  );
};
export default InputField;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vh * 1.5,
    backgroundColor: COLORS.white,
    height: vh * 8,
    paddingVertical: vh * 1,
    paddingLeft: vw * 3,
    borderRadius: vw * 4.5,
    borderColor: COLORS.black + 22,
    borderWidth: 1.5,
  },
  textcontainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  label: {color: COLORS.black + 60, fontSize: vh * 1.5},
  inputContainer: {
    width: '90%',
    fontFamily: fonts.DMSans.regular,
    color: COLORS.textColor,
    fontSize: vh * 1.6,
  },
  iconView: {
    width: '15%',
    height: '100%',
  },
  eyeIcon: {
    width: '60%',
    resizeMode: 'contain',
    height: '100%',
  },
});
