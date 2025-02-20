import React from 'react';
import {DescriptionView} from '../../components';
import styles from './styles';
import {View} from 'react-native';

const DealerTransferPriceInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        description={
          'Dealer transfer price screen shows product wise amount per bag in PKR that is applicable for the dealer.\n\nEffective date of the given price is displayed against each product.\n\nDTP per bag amount is based on dealer’s filer/non-filer and GST registered or not registered status.'
        }
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }      
      />
    </View>
  );
};
export default DealerTransferPriceInfoView;
