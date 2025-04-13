import React from 'react';
import {View} from 'react-native';
import {DescriptionView} from '../../components';
import styles from './styles';

const InvoiceReportInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
        description={
          'Invoice report screen displays list of invoices in last 90 days. This list does not include invoices of product shipped from plant sites (Goth Machhi Mirpur Mathelo and FFBL Karachi or Port) during the last three days.\n \n Invoice’s information includes invoice number, date, product, quantity and plant/warehouse information from where product has been shipped.\n \n You can view invoice related notification by scrolling invoice information to ritht or left and click on Notification option. This will open system generated Invoice related notification. A formatted report is provided to download invoices list in PDF format. Click on report button to download the report.\nThis report is not account statement.\n \n This report is not account statement.'
        }
      />
    </View>
  );
};
export default InvoiceReportInfoView;
