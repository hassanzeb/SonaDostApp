import React from 'react';
import {View} from 'react-native';
import {DMSansBold, DMSansMedium, DMSansSemiBold} from '../../../components';
import styles from '../styles';

const SingleAvailableView = ({name, allocated, remaining}) => {
  return (
    <View style={styles.card}>
      <DMSansBold style={styles.productName} name={name} />

      <View style={styles.allocatedRow}>
        <DMSansSemiBold
          style={styles.allocatedText}
          name={`Allocated Quota (${allocated} MT)`}
        />
        <View style={styles.allocatedValueContainer}>
          <DMSansMedium style={styles.allocatedValue} name={allocated} />
          <DMSansSemiBold style={styles.allocatedUnit} name={' MT'} />
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {width: `${(remaining / allocated) * 100}%`},
          ]}
        />
      </View>
      <View style={styles.percentageRow}>
        <DMSansSemiBold
          style={styles.chartText}
          name={`Remaining ${((remaining / allocated) * 100).toFixed(2)}%`}
        />
      </View>
    </View>
  );
};

export default SingleAvailableView;
