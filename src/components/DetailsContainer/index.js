import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import {DMSansBold, DMSansMedium, DMSansRegular} from '../../components';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const DetailsContainer = ({
  details,
  showSerialNumber = false,
  totalPendingIcon = null,
  expandable = false,
  isExpanded,
  onToggle,
  title,
  index,
  description,
  issuedDate,
  read,
}) => {
  const handlePress = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle();
  };
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.container}
      onPress={handlePress}>
        
      {expandable && (
        <View style={styles.header}>
          <View style={styles.labelContainer}>
            {showSerialNumber && (
              <DMSansBold style={styles.serialNo} name={`${index + 1}.`} />
            )}
            <DMSansBold style={styles.headerText} name={title} />
          </View>

          <Image
            source={isExpanded ? icons.upIcon : icons.downIcon}
            style={styles.icon}
          />
        </View>
      )}
      {!isExpanded && description && (
        <>
          <DMSansMedium style={styles.description} name={description} />
          {read && (
            <View style={styles.footerRow}>
              <DMSansBold style={styles.footerText} name={`Read: ${read}`} />
              <DMSansBold
                style={styles.footerText}
                name={`Issued Date: ${issuedDate}`}
              />
            </View>
          )}
        </>
      )}
      {(!expandable || isExpanded) && (
        <View style={styles.detailsContainer}>
          {details?.map((item, index) => {
            return (
              <View key={index} style={styles.detailRow}>
                <View style={styles.labelContainer}>
                  {totalPendingIcon && (
                    <Image
                      source={totalPendingIcon}
                      style={styles.pendingIcon}
                    />
                  )}
                  <DMSansMedium style={styles.detail} name={item?.label} />
                </View>
                <DMSansRegular style={styles.detail} name={item?.value} />
              </View>
            );
          })}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default DetailsContainer;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: vh * 2,
    marginBottom: vh * 2,
    borderRadius: vw * 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serialNo: {
    marginRight: vh,
    fontSize: vw * 4.5,
  },
  headerText: {
    fontSize: vw * 4.5,
  },
  icon: {
    width: vw * 6,
    height: vh * 3,
    resizeMode: 'containF',
  },
  detailsContainer: {
    marginTop: vh,
  },
  description: {
    fontSize: vw * 3.7,
    color: COLORS.descriptionColor,
    marginTop: vh * 0.5,
    paddingTop: vh,
    textAlign: 'left',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vh * 2,
    borderTopWidth: 1,
    borderColor: COLORS.borderColor,
    paddingTop: vh * 1.5,
    width: '100%',
  },
  footerText: {
    fontSize: vw * 3,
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
  detail: {
    fontSize: vw * 3.7,
  },
  pendingIcon: {
    width: vw * 4,
    height: vh * 2,
    marginRight: vw * 2,
  },
});
