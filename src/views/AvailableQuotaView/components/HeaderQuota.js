import React from 'react';
import PieChart from 'react-native-pie-chart';
import {DMSansBold, DMSansRegular, DMSansSemiBold} from '../../../components';
import {View} from 'react-native';
import styles from '../styles';

const HeaderQuota = ({
  dealerName,
  dealerId,
  total,
  available,
  series,
  seriesAvailable,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.row}>
        <DMSansSemiBold style={styles.dealerName} name={'Dealer Name: '} />
        <DMSansRegular
          style={styles.location}
          name={`${dealerName} (${dealerId})`}
        />
      </View>

      <View style={styles.quotaContainer}>
        <View style={styles.chartBox}>
          <DMSansSemiBold
            style={styles.productName}
            name={'Total Allocated Quota'}
          />
          <PieChart widthAndHeight={130} series={series} cover={0.75} />
          <DMSansBold
            style={styles.chartInside}
            name={`Total Quota ${total} MT`}
          />
        </View>
        <View style={styles.chartBox}>
          <DMSansSemiBold
            style={styles.productName}
            name={'Available    Quota'}
          />
          <PieChart
            widthAndHeight={130}
            series={seriesAvailable}
            cover={0.75}
          />
          <DMSansBold
            style={styles.chartInside}
            name={`Available ${available && available?.toFixed(1)} MT`}
          />
        </View>
      </View>
    </View>
  );
};

export default HeaderQuota;
