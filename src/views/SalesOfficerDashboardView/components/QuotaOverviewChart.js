import React from 'react'
import { View } from 'react-native'
import styles from '../styles';
import { DMSansBold, DMSansMedium } from '../../../components';
import { LineChart } from 'react-native-gifted-charts';
import { vh, vw } from '../../../theme/dimenstion';
import { COLORS } from '../../../theme/colors';

const QuotaOverviewChart = ({allocatedQuotaData, usedQuotaData,}) => {
  return (
    <View style={styles.chartContainer}>
      <DMSansBold style={styles.chartTitle} name={'Quota Overview'}/>
      <LineChart
        data={allocatedQuotaData}
        data2={usedQuotaData}
        thickness={2.5}
        thickness2={2.5}
        color={COLORS.salesChartTop}
        color2={COLORS.consumed}
        areaChart curved
        startFillColor={COLORS.salesChartTop}
        startOpacity={0.3}
        startFillColor2={COLORS.consumed}
        startOpacity2={0.3}  
        yAxisColor="transparent" width={310} height={250} 
        xAxisLabelTextStyle={{
          fontSize: vh
        }}
        dataPointsColor={COLORS.salesChartTop}
        dataPointsColor2={COLORS.consumed}
      />
      <View style={styles.legendContainer}>
        {[
          { color: COLORS.salesChartTop, label: 'Allocated' },
          { color: COLORS.consumed, label: 'Consumed' },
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

export default QuotaOverviewChart