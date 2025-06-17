import React from 'react';
import {StyleSheet, View} from 'react-native';
import Pdf from 'react-native-pdf';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';

const PdfView = ({data}) => {
  const base64 = `data:application/pdf;base64,${data}`;
  return (
    <View style={styles.container}>
      <Pdf
        source={{
          uri: data
            ? base64
            : 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
          cache: true,
        }}
        trustAllCerts={false}
        style={styles.subContainer}
      />
    </View>
  );
};
export default PdfView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingHorizontal: vw * 4,
    paddingVertical: vh,
  },
  subContainer: {
    flex: 1,
  },
});
