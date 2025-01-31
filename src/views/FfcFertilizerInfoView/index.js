import React from 'react';
import {View} from 'react-native';
import {DescriptionView} from '../../components';
import styles from './styles';

const FfcFertilizerInfoView = () => {
  return (
    <View style={styles.container}>
      <DescriptionView
        noteDescription={
          'Please contact Head of Sales District for further details.'
        }
        description={
          'This screen provides detailed information regarding different fertilizers manufactured and marketed by FFC. Information is provided in Urdu.\n\n Click on any fertilizer product to view details in Urdu. Importance of a particular fertilizer along with its proper use on crops is briefed.'
        }
      />
    </View>
  );
};
export default FfcFertilizerInfoView;
