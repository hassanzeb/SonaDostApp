import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';
import {
  Button,
  DMSansMedium,
  DMSansSemiBold,
  LottieLoader,
  NoData,
  ValuePicker,
} from '../../components';
import {vh, vw} from '../../theme/dimenstion';

const DealerAccountStatementView = ({
  dates,
  onSelectDate,
  years,
  selectedYear,
  onSelectYear,
  callSent,
  loading,
  file,
  fetchStatement,
  onPressView,
  onPressDowload,
}) => {
  return (
    <ScrollView
      contentContainerStyle={styles.paddingBottom}
      showsVerticalScrollIndicator={false}
      style={styles.container}>
      <ValuePicker
        value={selectedYear}
        onSelectValue={onSelectYear}
        list={
          years?.length > 0
            ? years?.map(record => ({
                label: record,
                value: record,
              }))
            : []
        }
        containerStyle={styles.yearContainer}
        placeholder={'Select Year'}
      />
      {selectedYear && (
        <View style={styles.row}>
          <DatePicker
            value={dates?.fromDateLabel}
            onSelectValue={date => onSelectDate('fromDate', date)}
            placeholder={'Select Start Date'}
            containerStyle={styles.datePicker}
            minimumDate={new Date(selectedYear, 0, 1)}
            maximumDate={new Date(selectedYear, 11, 31)}
          />
          <DatePicker
            value={dates?.toDateLabel}
            onSelectValue={date => onSelectDate('toDate', date)}
            placeholder={'Select End Date'}
            containerStyle={styles.datePicker}
            minimumDate={new Date(selectedYear, 0, 1)}
            maximumDate={new Date(selectedYear, 11, 31)}
          />
        </View>
      )}
      {!loading && file && dates?.fromDate && dates?.toDate && (
        <View style={styles.downloadViewContainer}>
          <View style={styles.simpleRow}>
            <Image style={styles.pdfIcon} source={icons.pdfIcon} />
            <DMSansSemiBold
              style={styles.fileName}
              name={'Account Statement'}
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
              <View style={[styles.iconContainer]}>
                <Image style={styles.icon} source={icons.downloadIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'Download'} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {callSent && !loading && file > 0 && <NoData />}
      <Button
        onPress={fetchStatement}
        buttonName={'Generate Report'}
        containerStyle={styles.button}
      />

      <LottieLoader show={loading} />
    </ScrollView>
  );
};
export default DealerAccountStatementView;
