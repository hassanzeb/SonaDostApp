import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import {SingleDashboardCard} from './components';
import {BarChart} from 'react-native-gifted-charts';
import {vh, vw} from '../../theme/dimenstion';
import {DMSansBold, DMSansMedium, Loading} from '../../components';
import {COLORS} from '../../theme/colors';

const DashboardView = ({data, onPressMenu, barData, loading}) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {loading ? (
        <Loading />
      ) : (
        <>
          <View style={styles.barChartContainer}>
            <View style={styles.countContainer}>
              <DMSansBold
                style={[styles.count, {fontSize: vh * 3.2}]}
                name={'Sales'}
              />
              <DMSansBold style={styles.unit} name="MT" />
            </View>
            <BarChart
              data={barData}
              barWidth={vw * 2.8}
              spacing={(100 / barData?.length) * vw}
              roundedTop
              roundedBottom
              hideRules
              xAxisThickness={0}
              yAxisThickness={0}
              yAxisTextStyle={styles.yAxisStyle}
            />
            <View style={styles.row2}>
              <View style={styles.simpleRow}>
                <View style={styles.circledView} />
                <DMSansMedium
                  style={styles.label}
                  name={'All Prod Sales 2025'}
                />
              </View>
              <View style={[styles.simpleRow, {marginLeft: vw * 2}]}>
                <View
                  style={[
                    styles.circledView,
                    {backgroundColor: COLORS.barCharColor1},
                  ]}
                />
                <DMSansMedium
                  style={styles.label}
                  name={'All Prod Sales 2024'}
                />
              </View>
            </View>
          </View>
          <View style={styles.cardContainer}>
            {data?.map((item, index) => (
              <SingleDashboardCard
                onPress={() => onPressMenu(item?.to, item)}
                key={index}
                count={item?.count}
                label={item?.label}
                description={item?.description}
                showUnit={item?.showUnit}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
};
export default DashboardView;
