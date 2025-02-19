import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium, TableView} from '../../components';

const AccountBalanceView = ({
  headers,
  data,
  loading,
  dealerName,
  dealerCode,
  returnBalances,
}) => {
  return (
    <View style={styles.container}>
      <DMSansBold style={styles.dealerInfo} name={dealerCode ?? '--'} />
      <DMSansBold style={styles.dealerInfo} name={dealerName ?? '--'} />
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

      <TableView loading={loading} data={data} headers={headers} />
      {!loading && data && (
        <>
          <View style={styles.footer}>
            <DMSansMedium
              style={styles.amount}
              name={`FFC Product Balance (Rs): ${returnBalances('ffc')}`}
            />
          </View>
          <View style={styles.footer}>
            <DMSansMedium
              style={styles.amount}
              name={`FFBL Product Balance (Rs): ${returnBalances('ffbl')}`}
            />
          </View>
          <View style={styles.simpleSpaceBetween}>
            <DMSansBold style={styles.amountBold} name={'Total (Rs):'} />
            <DMSansBold style={styles.amountBold} name={returnBalances()} />
          </View>
        </>
      )}
    </View>
  );
};
export default AccountBalanceView;
