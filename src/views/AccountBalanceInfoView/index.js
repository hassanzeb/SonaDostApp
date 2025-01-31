import React from 'react';
import {DescriptionView} from '../../components';
import {View} from 'react-native';
import styles from './styles';

const AccountBalanceInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        bullets={[
          'ASC (Ask Sona Card Slip)',
          'CDS (Cash Deposit Slip)',
          'CRM (Credit Memo)',
          'DD (Demand Draft)',
          'DMA (DMA FI)',
          'PDC (Post Dated Cheque)',
          'PO (Pay Order)',
          'STW (GST withheld)',
          'TCS (Traveler Cheques)',
          'TXC (Tax Challan)',
        ]}
        description={
          'Dealer account balance screen shows dealer balance along with dealer basic information.\n\nPlease note that only those FI types have been used for dealer balance calculation which can be used for sales order creation.\n\nFollowing financial instrument (FI) types for cash order generation have been included while calculating dealer balance.\n\n'
        }
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
      />
    </View>
  );
};
export default AccountBalanceInfoView;
