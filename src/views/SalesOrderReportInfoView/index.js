import React from 'react';
import {View} from 'react-native';
import {DescriptionView} from '../../components';
import styles from './styles';

const SalesOrderReportInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
        description={
          'Sales order report screen displays list of sales orders along with total number of orders in current year information.\n\n Sales orders information in blue text depicts sales order which have been completely shipped.\n\nOrder’s Information includes sale order number, order date, product, order quantity and plant/warehouse order information. A formatted report is provided to download order list in PDF format. Click on report button to download the report.'
        }
      />
    </View>
  );
};
export default SalesOrderReportInfoView;
