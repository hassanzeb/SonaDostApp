/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import styles from '../styles';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansMedium} from '../../../components';
import {vh, vw} from '../../../theme/dimenstion';
import {fonts} from '../../../assets/fonts';

const ProductWiseChart = ({productWiseData, onPressBar}) => {
  return (
    <View style={styles.chartContainer}>
      <DMSansBold
        style={styles.chartTitle}
        name="Product Wise Quota (MT) as on current date"
      />
      <BarChart
        onPress={data => onPressBar(data)}
        stackData={productWiseData}
        barWidth={vw * 6}
        spacing={vw * 15}
        width={70 * vw}
        yAxisTextStyle={styles.yAxisStyle}
        noOfSections={5}
        yAxisColor={COLORS.black}
        xAxisLabelTextStyle={{
          fontSize: vw * 2,
          width: vw * 20,
          fontFamily: fonts.DMSans.bold,
          color: COLORS.black,
        }}
      />
      <View style={styles.legendContainer}>
        {[
          {color: COLORS.barConsumed, label: 'Consumed'},
          {color: COLORS.barBalanced, label: 'Balance'},
        ].map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, {backgroundColor: item.color}]} />
            <DMSansMedium style={styles.legendText} name={item.label} />
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProductWiseChart;
