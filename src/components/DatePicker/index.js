/* eslint-disable curly */
import React, {useState} from 'react';
import {Image, StyleSheet, View, TouchableOpacity} from 'react-native';
import {icons} from '../../assets';
import {COLORS} from '../../theme/colors';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {vh, vw} from '../../theme/dimenstion';
import DMSansMedium from '../DMSansMedium';
import moment from 'moment';

const DatePicker = ({
  label,
  disabled,
  value,
  labelStyle,
  placeholder,
  containerStyle,
  onSelectValue,
  mode,
  maximumDate,
  minimumDate,
}) => {
  const [showModal, setShowModal] = useState(false);

  const parseValueToDate = () => {
    if (value) {
      const parsed = moment(value, 'DD/MM/YYYY');
      if (parsed.isValid()) return parsed.toDate();
    }
    if (minimumDate && maximumDate) {
      const today = new Date();
      if (today >= minimumDate && today <= maximumDate) {
        return today;
      }
      return maximumDate;
    }
    if (minimumDate) return minimumDate;
    if (maximumDate) return maximumDate;
    return new Date();
  };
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
              !value && {color: COLORS.black + '88'},
              disabled && {color: COLORS.black + '55'},
            ]}
            name={value ? value : placeholder}
          />
          <View style={styles.iconView}>
            <Image style={styles.dropDownIcon} source={icons.date} />
          </View>
        </TouchableOpacity>
      </View>
      <DateTimePickerModal
        date={parseValueToDate()}
        display="inline"
        minimumDate={minimumDate ?? null}
        maximumDate={maximumDate ? maximumDate : new Date()}
        onCancel={() => setShowModal(false)}
        mode={mode ? mode : 'date'}
        isVisible={showModal}
        onConfirm={date => {
          if (onSelectValue && typeof onSelectValue === 'function') {
            onSelectValue(date);
          }
          setShowModal(false);
        }}
      />
    </View>
  );
};

export default DatePicker;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: vh * 3,
  },
  subContainer: {
    height: vh * 5,
    width: '100%',
  },
  labelContainer: {
    alignItems: 'flex-start',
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
    width: '75%',
  },
  iconView: {
    width: '25%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropDownIcon: {
    width: '100%',
    resizeMode: 'contain',
    height: '55%',
  },
  label: {
    fontSize: vh * 1.55,
    color: COLORS.black,
  },
});
