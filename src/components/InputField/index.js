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
  value,
  onChangeText,
  keyboardType = 'default',
  error,
  onEndEditing,
  autoComplete,
  maxLength,
  textContentType,
}) => {
  const [showPassword, setShowPassword] = useState(true);
  const Wrapper = secureTextEntry ? TouchableOpacity : View;
  return (
    <>
      <View
        style={[
          styles.container,
          containerStyle,
          disabled && {backgroundColor: COLORS.grey},
        ]}>
        <View style={styles.textcontainer}>
          {inputLabel && (
            <DMSansRegular name={inputLabel} style={styles.label} />
          )}
          <TextInput
            secureTextEntry={showPassword ? secureTextEntry : false}
            placeholder={placeholder}
            placeholderTextColor={COLORS.black}
            style={[styles.inputContainer]}
            editable={!disabled}
            keyboardType={keyboardType}
            onChangeText={onChangeText}
            value={value}
            textContentType={textContentType ?? 'emailAddress'}
            autoComplete={autoComplete ?? 'email'}
            maxLength={maxLength}
            onEndEditing={onEndEditing}
          />
        </View>
        {(setIcon || secureTextEntry) && (
          <Wrapper
            onPress={() => setShowPassword(!showPassword)}
            activeOpacity={0.8}
            style={styles.iconView}>
            <Image
              style={styles.eyeIcon}
              source={
                secureTextEntry
                  ? !showPassword
                    ? icons.viewIcon
                    : icons.eyeIcon
                  : setIcon
              }
            />
          </Wrapper>
        )}
      </View>
      {error && <DMSansRegular style={styles.errorText} name={error} />}
    </>
  );
};
export default InputField;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vh * 0.5,
    backgroundColor: COLORS.white,
    height: vh * 7,
    paddingVertical: vh,
    paddingLeft: vw * 3,
    borderRadius: vw * 4.5,
    borderColor: COLORS.black + 22,
    borderWidth: 1.5,
  },
  textcontainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  label: {color: COLORS.black, fontSize: vh * 1.5},
  inputContainer: {
    padding: 0,
    width: '90%',
    fontFamily: fonts.DMSans.semibold,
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
  errorText: {
    textAlign: 'left',
    color: COLORS.rejected,
    marginLeft: vw * 3,
  },
});
