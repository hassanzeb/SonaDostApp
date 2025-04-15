import {TouchableOpacity, View} from 'react-native';
import React, {Fragment} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {DMSansBold, Loading, TableView} from '../../components';
import styles from './styles';

const ProductWiseQoutaView = ({
  data,
  headers,
  qoutaType,
  loading,
  handlePress,
  calculateSum,
}) => {
  const headerComponent = () => (
    <View style={styles.buttonsContainer}>
      <LinearGradient
        style={styles.buttonLayout}
        colors={
          qoutaType === 'Product'
            ? COLORS.orangeGradient
            : [COLORS.white, COLORS.white]
        }>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePress('Product')}>
          <DMSansBold
            style={[
              styles.buttonText,
              qoutaType === 'Product' ? {color: COLORS.white} : null,
            ]}
            name="By Product"
          />
        </TouchableOpacity>
      </LinearGradient>
      <LinearGradient
        style={styles.buttonLayout}
        colors={
          qoutaType === 'Dealer'
            ? COLORS.orangeGradient
            : [COLORS.white, COLORS.white]
        }>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePress('Dealer')}>
          <DMSansBold
            style={[
              styles.buttonText,
              qoutaType === 'Dealer' ? {color: COLORS.white} : null,
            ]}
            name="By Dealer"
          />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );

  const footerComponent = () => (
    <Fragment>
      {loading ? (
        <Loading />
      ) : (
        <View style={styles.footer}>
          <DMSansBold style={styles.footerText} name={`Total(MT):`} />
          <DMSansBold
            style={styles.footerText}
            name={calculateSum()?.totalConsumed ?? '--'}
          />
          <DMSansBold
            style={styles.footerText}
            name={calculateSum()?.totalAvaiable ?? '--'}
          />
          <DMSansBold
            style={styles.footerText}
            name={calculateSum()?.totalAllocated ?? '--'}
          />
        </View>
      )}
    </Fragment>
  );
  return (
    <View style={styles.container}>
      <TableView
        headerComponent={headerComponent}
        data={data}
        loading={loading}
        headers={headers}
        ListFooterComponent={footerComponent}
      />
    </View>
  );
};

export default ProductWiseQoutaView;
