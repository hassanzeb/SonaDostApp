import React from 'react';
import {View} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import styles from '../styles';
import {COLORS} from '../../../theme/colors';
import {DMSansBold, DMSansMedium} from '../../../components';
import {vw} from '../../../theme/dimenstion';
import {fonts} from '../../../assets/fonts';

const ProductWiseChart = ({productWiseData}) => {
  return (
    <View style={styles.chartContainer}>
      <DMSansBold style={styles.chartTitle} name="Product Wise Quota (MT)" />

      <BarChart
        stackData={productWiseData}
        barWidth={28}
        spacing={20}
        width={70 * vw}
        yAxisTextStyle={styles.yAxisStyle}
        noOfSections={5}
        yAxisColor={COLORS.black}
        xAxisLabelTextStyle={{
          fontSize: 9,
          fontFamily: fonts.DMSans.regular,
          color: COLORS.black,
          width: 50,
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
