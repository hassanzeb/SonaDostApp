import React from 'react';
import {View} from 'react-native';
import Pdf from 'react-native-pdf';
import styles from './styles';

const PdfView = ({route}) => {
  const {url} = route?.params || {};
  return (
    <View style={styles.container}>
      <Pdf
        source={{
          uri: url,
          cache: true,
        }}
        trustAllCerts={false}
        style={styles.pdf}
      />
    </View>
  );
};

export default PdfView;
