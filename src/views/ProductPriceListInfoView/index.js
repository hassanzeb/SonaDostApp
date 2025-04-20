import React from 'react';
import {View} from 'react-native';
import {DescriptionView} from '../../components';
import styles from './styles';

const ProductPriceListInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
        description={
          'Product price list provides product wise price list in a formatted report.\n\nEffective date of the given price is displayed against each product. This report can be downloaded in mobile and printed as per requirement.\n\nProduct price in this report are based on a particular sales district. Sales district information is also provided in report.'
        }
      />
    </View>
  );
};
export default ProductPriceListInfoView;
