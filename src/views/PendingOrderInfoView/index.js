import React from 'react';
import {View} from 'react-native';
import {DescriptionView} from '../../components';
import styles from './styles';

const PendingOrderInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
        description={
          'Pending orders tile on dashboard screen shows total pending orders quantity in MT. Pending orders details screens shows pending orders product wise.\n \nPlease select any product e.g Sona Urea (P) 50 KG to view further pending orders related details.\n \nWhile viewing information product wise, information can be sorted by tapping on any column name.\n \nSale Order number, order date, product and pending quantity in MT information is available on details page.'
        }
      />
    </View>
  );
};
export default PendingOrderInfoView;
