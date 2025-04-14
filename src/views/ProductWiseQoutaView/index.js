import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {DMSansBold, InputField, TableView} from '../../components';
import styles from './styles';
import {icons} from '../../assets';

const ProductWiseQoutaView = ({
  data,
  headers,
  qoutaType,
  loading,
  handlePress,
}) => {
  const headerComponent = () => (
    <>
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
      <InputField
        setIcon={icons.searchIcon}
        containerStyle={styles.search}
        placeholder="Search"
      />
    </>
  );

  const footerComponent = () => (
    <View style={styles.footer}>
      <DMSansBold style={styles.footerText} name={`Total(MT):${'123'}`} />
      <DMSansBold style={styles.footerText} name={'1200'} />
      <DMSansBold style={styles.footerText} name={'1200'} />
      <DMSansBold style={styles.footerText} name={'1200'} />
    </View>
  );
  return (
    <View style={styles.container}>
      <TableView
        headerComponent={headerComponent}
        loading={loading}
        data={data}
        headers={headers}
        ListFooterComponent={footerComponent}
      />
    </View>
  );
};

export default ProductWiseQoutaView;
