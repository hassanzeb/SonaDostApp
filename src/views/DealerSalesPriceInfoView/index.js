import React from 'react';
import {DescriptionView} from '../../components';
import styles from './styles';
import {View} from 'react-native';

const DealerSalesPriceInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        description={
          'Dealer sales profile shows dealer sales related information for current month and year.\n\nSales profile displays product wise month to date sale and year to date sale in MT.\n\nTotal month to date sale and year to date sale is also available on this page.'
        }
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
      />
    </View>
  );
};
export default DealerSalesPriceInfoView;
