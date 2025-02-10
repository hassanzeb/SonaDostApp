import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium, TableView} from '../../components';

const AccountBalanceView = ({headers, data}) => {
  return (
    <View style={styles.container}>
      <DMSansBold style={styles.dealerInfo} name={'1007983'} />
      <DMSansBold style={styles.dealerInfo} name={'Kissan Khad Dealer'} />
      <DMSansMedium
        style={styles.dateTime}
        name={'As on January 22,2025 11:09:01 AM'}
      />
      <View style={styles.row}>
        <DMSansBold style={styles.disclaimer} name={'[Disclaimer'} />
        <DMSansMedium
          style={styles.subjectText}
          name={' Subject to confirmation & verification]'}
        />
      </View>

      <TableView data={data} headers={headers} />

      <View style={styles.footer}>
        <DMSansMedium
          style={styles.amount}
          name={'FFC Product Balance (Rs): 1,441'}
        />
      </View>
      <View style={styles.footer}>
        <DMSansMedium
          style={styles.amount}
          name={'FFC Product Balance (Rs): 1,441'}
        />
      </View>
      <View style={styles.simpleSpaceBetween}>
        <DMSansBold style={styles.amountBold} name={'Total (Rs):'} />
        <DMSansBold style={styles.amountBold} name={'1,441'} />
      </View>
    </View>
  );
};
export default AccountBalanceView;
