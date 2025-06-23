import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  Button,
  DMSansRegular,
  InputField,
  LottieLoader,
} from '../../components';

const ChangePasswordView = ({
  data,
  setterForApiData,
  handleSubmit,
  validatePassword,
  passwordValidationText,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <InputField
        inputLabel="Password"
        placeholder="Enter Password"
        secureTextEntry
        error={data?.error_password}
        value={data?.password}
        onChangeText={text => setterForApiData('password', text)}
        onEndEditing={e => validatePassword(e.nativeEvent.text)}
      />
      <InputField
        inputLabel="Confirm Password"
        placeholder="Enter Confirm password"
        secureTextEntry
        value={data?.confirmPassword}
        error={data?.error_confirmPassword}
        onChangeText={text => setterForApiData('confirmPassword', text)}
      />
      <View style={styles.requirements}>
        {passwordValidationText?.map((text, index) => (
          <View style={styles.textContainer} key={index}>
            <DMSansRegular name="." style={styles.dot} />
            <DMSansRegular name={text} style={styles.text} />
          </View>
        ))}
      </View>
      <Button
        onPress={handleSubmit}
        buttonName={'Submit'}
        containerStyle={styles.button}
      />
      <LottieLoader show={loading} />
    </View>
  );
};
export default ChangePasswordView;
