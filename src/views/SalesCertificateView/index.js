import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';
import {
  Button,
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
  fetchCertificate,
  callSent,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <DatePicker
          value={dates?.fromDateLabel}
          onSelectValue={date => onSelectDate('fromDate', date)}
          placeholder={'Select Start Date'}
          containerStyle={styles.datePicker}
          maximumDate={new Date()}
          minimumDate={new Date(2000, 0, 1)}
        />
        <DatePicker
          value={dates?.toDateLabel}
          onSelectValue={date => onSelectDate('toDate', date)}
          placeholder={'Select End Date'}
          containerStyle={styles.datePicker}
          maximumDate={new Date()}
          minimumDate={new Date(2000, 0, 1)}
        />
      </View>
      {dates?.fromDate && dates?.toDate && file && (
        <View style={styles.downloadViewContainer}>
          <View style={styles.simpleRow}>
            <Image style={styles.pdfIcon} source={icons.pdfIcon} />
            <DMSansSemiBold
              style={styles.fileName}
              name={'Annual Sales Certificate'}
            />
          </View>
          <View style={[styles.simpleRow, styles.spacedContainer]}>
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
            <TouchableOpacity onPress={onPressDowload} style={styles.simpleRow}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={icons.downloadIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'Download'} />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {callSent && !file && !loading && <NoData />}
      <Button
        onPress={fetchCertificate}
        buttonName={'Generate Report'}
        containerStyle={styles.button}
      />
      <LottieLoader show={loading} />
    </View>
  );
};
export default SalesCertificateView;
