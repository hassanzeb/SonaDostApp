import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';
import {
  DMSansMedium,
  DMSansSemiBold,
  LottieLoader,
  NoData,
} from '../../components';
import {vh, vw} from '../../theme/dimenstion';

const SalesCertificateView = ({
  dates,
  onSelectDate,
  loading,
  onPressDowload,
  onPressView,
  file,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <DatePicker
          value={dates?.fromDate}
          onSelectValue={date => onSelectDate('fromDate', date)}
          placeholder={'Select Start Date'}
          containerStyle={styles.datePicker}
        />
        <DatePicker
          value={dates?.toDate}
          onSelectValue={date => onSelectDate('toDate', date)}
          placeholder={'Select End Date'}
          containerStyle={styles.datePicker}
        />
      </View>
      {dates?.fromDate && dates?.toDate && file && (
        <View style={styles.downloadViewContainer}>
          <View style={styles.simpleRow}>
            <Image style={styles.pdfIcon} source={icons.pdfIcon} />
            <DMSansSemiBold
              style={styles.fileName}
              name={`Annual Sales Certificate`}
            />
          </View>
          <View style={[styles.simpleRow, styles.spacedContainer]}>
            <TouchableOpacity onPress={onPressDowload} style={styles.simpleRow}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={icons.downloadIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'Download'} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPressView} style={styles.simpleRow}>
              <View
                style={[
                  styles.iconContainer,
                  {marginLeft: vw * 3, marginTop: vh * 0.4},
                ]}>
                <Image style={styles.icon} source={icons.viewIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'View'} />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {dates?.fromDate && dates?.toDate && !file && !loading && <NoData />}
      <LottieLoader show={loading} />
    </View>
  );
};
export default SalesCertificateView;
