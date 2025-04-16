import React from 'react';
import {View} from 'react-native';
import {PieChart} from 'react-native-gifted-charts';
import {DMSansBold, DMSansMedium} from '../../../components';
import styles from '../styles';
import {COLORS} from '../../../theme/colors';

const SalesPieChart = ({salesPieData}) => {
  return (
    <View style={styles.chartContainer}>
      <DMSansBold style={styles.chartTitle} name="Sales Officer Target (MT)" />
      <View style={styles.pieContainer}>
        <PieChart
          data={salesPieData}
          isThreeD
          tiltAngle={40}
          shadow
          radius={90}
        />
      </View>

      <View style={styles.legendContainer}>
        {salesPieData.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, {backgroundColor: item.color}]} />
            <DMSansMedium style={styles.legendText} name={item.label} />
          </View>
        ))}
      </View>
    </View>
  );
};

export default SalesPieChart;
