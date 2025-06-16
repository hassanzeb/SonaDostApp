import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';
import {DMSansMedium, DMSansRegular, DMSansSemiBold} from '../../components';
import {vh, vw} from '../../theme/dimenstion';

const DealerAccountStatementView = ({dates, onSelectDate}) => {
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
      {dates?.fromDate && dates?.toDate && (
        <View style={styles.downloadViewContainer}>
          <View style={styles.simpleRow}>
            <Image style={styles.pdfIcon} source={icons.pdfIcon} />
            <DMSansSemiBold
              style={styles.fileName}
              name={`Account Statement ${dates?.fromDate}-${dates?.toDate}`}
            />
          </View>
          <View style={[styles.simpleRow, styles.spacedContainer]}>
            <TouchableOpacity style={styles.simpleRow}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={icons.downloadIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'Download'} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.simpleRow}>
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
    </View>
  );
};
export default DealerAccountStatementView;
