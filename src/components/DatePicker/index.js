import React, { useState } from 'react'
import {
    Image,
    StyleSheet,
    View,
    TouchableOpacity,
  } from 'react-native';
  import {icons} from '../../assets';
  import {COLORS} from '../../theme/colors';
  import DateTimePickerModal from 'react-native-modal-datetime-picker';
  import moment from 'moment';
import DMSansRegular from '../DMSansRegular';
import { vh, vw } from '../../theme/dimenstion';
import DMSansMedium from '../DMSansMedium';
  
const DatePicker = ({
    label,
    disabled,
    value,
    labelStyle,
    placeholder,
    containerStyle,
    onSelectValue,
    rightIcon,
    mode,
  }) => {
    const [showModal, setShowModal] = useState(false);
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.subContainer}>
        <View style={styles.labelContainer}>
          <DMSansMedium style={[styles.label, labelStyle]} name={label} />
        </View>
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            setShowModal(!showModal);
          }}
          style={styles.innerContainer}>
          <DMSansMedium
            style={[
              styles.pickerText,
              placeholder && {color: COLORS.black},
              disabled && {color: COLORS.black + '55'},
            ]}
            name={value ? value : placeholder}
          />
          <View style={styles.iconView}>
            <Image
              style={styles.dropDownIcon}
              source={icons.calender}
            />
          </View>
        </TouchableOpacity>
      </View>
      <DateTimePickerModal
        maximumDate={new Date()}
        onCancel={() => setShowModal(false)}
        mode={mode ? mode : 'date'}
        isVisible={showModal}
        onConfirm={date => {
          if (onSelectValue && typeof onSelectValue === 'function') {
            onSelectValue(moment(date).format('DD/MMM/YYYY'));
          }
          setShowModal(false);
        }}
      />
    </View>
  )
}

export default DatePicker
const styles = StyleSheet.create({
    container: {
      width: '100%',
      marginBottom: vh * 3,
    },
    subContainer: {
      height: vh * 4.5,
      width: '100%',
    },
    labelContainer: {
      alignItems: 'flex-start',
      backgroundColor: COLORS.appBackground,
    },
    innerContainer: {
      backgroundColor: COLORS.white,
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: vw,
      width: '100%',
      height: '100%',
      borderColor: COLORS.black + '22',
      borderWidth: 1.5,
      borderRadius: vw * 2,
      paddingHorizontal: vw * 2,
    },
    pickerText: {
      fontSize: vh * 1.5,
      textAlign: 'left',
      color: COLORS.black,
      width: '80%',
    },
    iconView: {
      width: '25%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    dropDownIcon: {
      width: '44%',
      resizeMode: 'contain',
      height: '60%',
    },
    label: {
      fontSize: vh * 1.55,
      color: COLORS.black,
    },
  });
  