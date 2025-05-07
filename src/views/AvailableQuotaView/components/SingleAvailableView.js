import React from 'react';
import {View} from 'react-native';
import {DMSansBold, DMSansMedium, DMSansSemiBold} from '../../../components';
import styles from '../styles';

const SingleAvailableView = ({name, allocated, consumed, available}) => {
  return (
    <View style={styles.card}>
      <DMSansBold style={styles.productName} name={name} />

      <View style={styles.allocatedRow}>
        <DMSansSemiBold
          style={styles.allocatedText}
          name={`Allocated Quota (${allocated} MT)`}
        />
        <View style={styles.allocatedValueContainer}>
          <DMSansMedium style={styles.allocatedValue} name={consumed} />
          <DMSansSemiBold style={styles.allocatedUnit} name={' MT'} />
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {width: `${(consumed / allocated) * 100}%`},
          ]}
        />
      </View>
      <View style={styles.percentageRow}>
        <DMSansSemiBold
          style={styles.chartText}
          name={`Available Quota ${parseFloat(available).toFixed(2)} MT`}
        />
      </View>
    </View>
  );
};

export default SingleAvailableView;
