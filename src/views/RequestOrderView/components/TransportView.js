import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {icons} from '../../../assets';
import {DMSansBold} from '../../../components';
import OrderDetailView from './OrderDetailView';
import {vh, vw} from '../../../theme/dimenstion';
import {COLORS} from '../../../theme/colors';
import StepNavigationButtonView from './StepNavigationButtonView';

const TransportView = ({
  orderDetails,
  details,
  id,
  handleOrderDetail,
  toggleAccordion,
  expandedOrder,
}) => {
  const [active, setActive] = useState(details[id]);
  const handlePress = () => {
    handleOrderDetail({value: active, property: 'location', step: 5});
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        {details.map((detail, index) => (
          <TouchableOpacity
            onPress={() => setActive(detail?.value)}
            style={[
              styles.button,
              active === detail.value ? styles.active : null,
            ]}
            key={index}>
            <Image source={icons.building} />
            <DMSansBold
              name={detail.label}
              style={active === detail.value ? styles.activeText : null}
            />
          </TouchableOpacity>
        ))}
      </View>
      <OrderDetailView
        expandedOrder={expandedOrder}
        toggleAccordion={toggleAccordion}
        orderDetails={orderDetails}
      />
      <StepNavigationButtonView handleNext={handlePress} />
    </View>
  );
};

export default TransportView;

const styles = StyleSheet.create({
  container: {
    gap: vh * 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: vw * 2,
    marginBottom: vh * 2,
  },
  button: {
    resizeMode: 'contain',
    flex: 1,
    height: vh * 12,
    borderRadius: vw * 3,
    justifyContent: 'center',
    alignItems: 'center',
    gap: vh * 1.5,
  },
  active: {backgroundColor: COLORS.darkBlue},
  activeText: {color: COLORS.white},
});
