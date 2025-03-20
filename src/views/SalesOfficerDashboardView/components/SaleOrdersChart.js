import React from 'react';
import { View } from 'react-native';
import styles from '../styles';
import { DMSansBold, DMSansMedium } from '../../../components';
import { LineChart } from 'react-native-gifted-charts';
import { vh } from '../../../theme/dimenstion';
import { COLORS } from '../../../theme/colors';

const SaleOrdersChart = ({newOrderData, approvedData}) => {
  return (
    <View style={styles.chartContainer}>
      <DMSansBold style={styles.chartTitle} name={'Sale Orders'}/>
      <LineChart
        data={newOrderData}
        data2={approvedData}
        thickness={2.5}
        thickness2={2.5}
        color={COLORS.salesChartTop}
        color2={COLORS.salesChartBottom}
        areaChart
        startFillColor={COLORS.salesChartTop}
        startOpacity={0.3}
        startFillColor2={COLORS.salesChartBottom}
        startOpacity2={0.3}
        yAxisColor="transparent" width={310} height={250} 
        xAxisLabelTextStyle={{
          fontSize: vh
        }}
        dataPointsColor={COLORS.salesChartTop}
        dataPointsColor2={COLORS.salesChartBottom}
      />
      <View style={styles.legendContainer}>
        {[
          { color: COLORS.salesChartTop, label: 'New Order' },
          { color: COLORS.salesChartBottom, label: 'Approved' },
        ].map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: item.color }]} />
            <DMSansMedium style={styles.legendText} name={item.label}/>
          </View>
        ))}
      </View>
    </View>
  )
}

export default SaleOrdersChart