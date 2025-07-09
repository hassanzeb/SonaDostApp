import React, {Fragment, useState} from 'react';
import DMSansSemiBold from '../DMSansSemiBold';
import {
  Image,
  LayoutAnimation,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';
import NoData from '../NoData';
import DMSansMedium from '../DMSansMedium';

const ValuePicker = ({
  value,
  placeholder,
  label,
  list,
  labelStyle,
  onSelectValue,
  containerStyle,
}) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const _onPressContainer = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowDropDown(!showDropDown);
  };

  return (
    <Fragment>
      {label && (
        <DMSansSemiBold
          style={[styles.labelText, labelStyle]}
          name={label ?? '--'}
        />
      )}
      <TouchableOpacity
        onPress={_onPressContainer}
        activeOpacity={0.8}
        style={[styles.pickerContaienr, containerStyle]}>
        <DMSansMedium
          style={[styles.paymentTerms, !value && {color: COLORS.black + '88'}]}
          name={value ? value : placeholder}
        />
        <Image style={styles.dropDownArrow} source={icons.dropDownArrow} />
      </TouchableOpacity>
      {list?.length > 0
        ? showDropDown &&
          list?.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                _onPressContainer();
                onSelectValue(item);
              }}
              activeOpacity={0.8}
              style={styles.itemContainer}>
              <DMSansSemiBold style={styles.name} name={item?.label ?? '--'} />
            </TouchableOpacity>
          ))
        : showDropDown && <NoData />}
    </Fragment>
  );
};
export default ValuePicker;

const styles = StyleSheet.create({
  pickerContaienr: {
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: vw * 2,
    paddingVertical: vh * 2,
    flexDirection: 'row',
    borderRadius: vw * 2,
    borderColor: COLORS.borderColor,
  },
  labelText: {
    marginVertical: vh,
    textAlign: 'left',
    color: COLORS.textColorLight,
    fontSize: vw * 4,
  },
  dropDownArrow: {
    tintColor: COLORS.black + '88',
    top: vh * 0.2,
    height: vh,
    width: vw * 10,
    resizeMode: 'contain',
  },
  paymentTerms: {
    width: '80%',
    textAlign: 'left',
    color: COLORS.black,
    fontSize: vh * 1.6,
  },
  itemContainer: {
    width: '100%',
    paddingVertical: vh * 1.5,
    borderWidth: 1,
    paddingHorizontal: vw * 2,
    borderColor: COLORS.borderColor,
    backgroundColor: COLORS.white,
  },
  name: {
    textAlign: 'left',
    color: COLORS.textColor,
    fontSize: vh * 1.5,
  },
});
