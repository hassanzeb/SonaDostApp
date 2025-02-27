import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DescriptionView, DMSansMedium} from '../../components';

const OFTRegMCBView = ({}) => {
  return (
    <View style={styles.container}>
      <View style={styles.noteView}>
        <DMSansMedium
          style={styles.fundTransferText}
          name="Online Fund Transfer (OFT) Bank Registration."
        />
      </View>
      <View style={styles.Descontainer}>
        <DescriptionView
          description={
            'Please download and fill this form of the bank for account activation regarding online funds transfer of FFC\n \nBank will provide online funds transfer (OFT) portal to you once this form alongwith other required information submitted to the bank by FFC.\n \nTap on the following button to download the form. Please contact your Head of Sales District for further detail.'
          }
        />
      </View>
    </View>
  );
};

export default OFTRegMCBView;
