import React from 'react';
import {PieChart} from 'react-native-gifted-charts';
import {DMSansBold, DMSansRegular, DMSansSemiBold} from '../../../components';
import {View} from 'react-native';
import styles from '../styles';
import {COLORS} from '../../../theme/colors';
import {vw} from '../../../theme/dimenstion';

const HeaderQuota = ({dealerName, dealerId, pieData, totalQuota}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.row}>
        <DMSansSemiBold style={styles.dealerName} name={'Dealer Name: '} />
        <DMSansRegular
          style={styles.location}
          name={`${dealerName} (${dealerId})`}
        />
      </View>

      <DMSansSemiBold
        style={styles.productName}
        name={`Total Allocated Quota : ${totalQuota} MT`}
      />
      {pieData?.length > 0 && (
        <View style={styles.pieContainer}>
          <PieChart
            data={pieData}
            showText
            textColor={COLORS.white}
            radius={vw * 25}
            textSize={vw * 3}
          />
          <View style={styles.row}>
            <View style={styles.row}>
              <View style={styles.consumedContainer} />
              <DMSansBold style={styles.spacedText} name={'Consumed Quota'} />
            </View>
            <View style={styles.row}>
              <View
                style={[
                  styles.consumedContainer,
                  styles.spacedText,
                  {backgroundColor: COLORS.barBalanced},
                ]}
              />
              <DMSansBold style={styles.spacedText} name={'Available Quota'} />
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default HeaderQuota;
