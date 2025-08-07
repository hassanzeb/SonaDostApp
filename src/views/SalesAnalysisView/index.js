import React from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import DatePicker from '../../components/DatePicker';
import {icons} from '../../assets';
import {
  Button,
  DMSansBold,
  DMSansMedium,
  DMSansSemiBold,
  LottieLoader,
  NoData,
  ValuePicker,
} from '../../components';

const SalesAnalysisView = ({
  dates,
  onSelectDate,
  loading,
  onPressDowload,
  onPressFileDownload,
  products,
  onSelectProduct,
  selectedProducts,
  onPressRemove,
  fetchReport,
  data,
  callSent,
}) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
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
      <ValuePicker
        list={products}
        onSelectValue={onSelectProduct}
        containerStyle={styles.productContainer}
        placeholder={'Select Product'}
      />
      {selectedProducts?.length > 0 && (
        <View style={styles.warppedRow}>
          {selectedProducts?.map((product, index) => (
            <View key={index} style={styles.nextButton}>
              <DMSansBold name={product?.label} style={styles.nextText} />
              <TouchableOpacity
                onPress={() => onPressRemove(index)}
                style={styles.closeContainer}>
                <Image style={styles.closeIcon} source={icons.close} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
      {data?.length > 0 && !loading && (
        <View style={styles.downloadViewContainer}>
          <View style={styles.simpleRow}>
            <Image style={styles.pdfIcon} source={icons.excel} />
            <DMSansSemiBold
              style={styles.fileName}
              name={'Sales Analysis Certificate'}
            />
          </View>
          <View style={[styles.simpleRow, styles.spacedContainer]}>
            <TouchableOpacity
              onPressIn={onPressFileDownload}
              onPress={onPressDowload}
              style={styles.simpleRow}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={icons.downloadIcon} />
              </View>
              <DMSansMedium style={styles.actionText} name={'Download'} />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {callSent && !loading && !data?.length > 0 && <NoData />}
      <Button
        onPress={fetchReport}
        buttonName={'Generate Report'}
        containerStyle={styles.button}
      />

      <LottieLoader show={loading} />
    </ScrollView>
  );
};
export default SalesAnalysisView;
