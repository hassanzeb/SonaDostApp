import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {DescriptionView, DMSansMedium, IconButton} from '../../components';
import {icons} from '../../assets';

const OFTRegHBLView = ({onPressHBLIos, onPressHBLAndroid}) => {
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
            'Download and install HBL Konnect app to register for online funds transfer.\n \nPlease tap on one of the following buttons to install HBL Konnect app.\n \nPlease contact your Head of Sales District for further detail.'
          }
        />
        <IconButton
          onPress={onPressHBLAndroid}
          icon={icons.downloadApp}
          buttonName={'Android Users'}
          containerStyle={styles.buttonContainer}
        />
        <IconButton
          onPress={onPressHBLIos}
          icon={icons.downloadApp}
          buttonName={'Apple Users'}
          containerStyle={styles.buttonContainer}
        />
      </View>
    </View>
  );
};

export default OFTRegHBLView;
