import React from 'react'
import { Image, StyleSheet, View } from 'react-native';
import { DMSansBold, DMSansMedium } from '../../components';
import { COLORS } from '../../theme/colors';
import { vh, vw } from '../../theme/dimenstion';

const DetailsContainer = ({ details, showSerialNumber = false, totalPendingIcon = null }) => {
  return (
    <View style={styles.detailsContainer}>
      {details.map((item, index) => {
        const isLastItem = index === details.length - 1;
        const TextComponent = item.isBold ? DMSansBold : DMSansMedium;
        const detailStyle = isLastItem ? styles.totalPending : styles.detailRow;

        return (
          <View key={index} style={detailStyle}>
            <View style={styles.labelContainer}>
              {showSerialNumber && <DMSansBold style={styles.serialNumber} name={index + 1} />}
              {isLastItem && totalPendingIcon && (
                <Image source={totalPendingIcon} style={styles.pendingIcon} />
              )}
              <TextComponent style={styles.detail} name={item.label} />
            </View>

            <View style={styles.valueContainer}>
              <TextComponent style={styles.detail} name={item.value} />
            </View>
          </View>
        );
      })}
    </View>
  )
}

export default DetailsContainer

const styles = StyleSheet.create({
     detailsContainer: {
        marginTop: vh,
      },
      detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: vh * 0.5,
        paddingVertical: vw,
      },
      totalPending: {
        fontSize: vw * 4,
        paddingTop: vh,
        borderTopWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.borderColor,
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      serialNumber: {
        fontSize: vw * 3.5,
        marginRight: vw,
      },
      detail: {
        fontSize: vw * 3.7,
      },
      valueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      pendingIcon: {
        width: vw * 4,
        height: vh * 2,
        marginRight: vw * 2,
      },
  });