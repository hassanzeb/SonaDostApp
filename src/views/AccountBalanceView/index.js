import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium, TableView} from '../../components';
import {formatCurrency} from '../../utils';
import moment from 'moment';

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
        name={`As on ${moment().format('MMMM DD,YYYY hh:mm:ss A')}`}
      />
      <View style={styles.row}>
        <DMSansBold style={styles.disclaimer} name={'[Disclaimer:'} />
        <DMSansMedium
          style={styles.subjectText}
          name={' Subject to confirmation & verification]'}
        />
      </View>

      <TableView
        ListFooterComponent={
          !loading &&
          data?.length > 0 && (
            <>
              <View style={styles.footer}>
                <DMSansMedium
                  style={styles.amount}
                  name={`FFC Product Balance (Rs): ${formatCurrency(
                    returnBalances('ffc'),
                  )}`}
                />
              </View>
              <View style={styles.footer}>
                <DMSansMedium
                  style={styles.amount}
                  name={`FFBL Product Balance (Rs): ${formatCurrency(
                    returnBalances('ffbl'),
                  )}`}
                />
              </View>
              <View style={styles.simpleSpaceBetween}>
                <DMSansBold style={styles.amountBold} name={'Total (Rs):'} />
                <DMSansBold
                  style={styles.amountBold}
                  name={formatCurrency(returnBalances())}
                />
              </View>
            </>
          )
        }
        loading={loading}
        data={data}
        headers={headers}
      />
    </View>
  );
};
export default AccountBalanceView;
