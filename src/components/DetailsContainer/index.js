import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  TouchableOpacity,
  LayoutAnimation,
} from 'react-native';
import {DMSansBold, DMSansMedium} from '../../components';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import {icons} from '../../assets';

const DetailsContainer = ({
  details,
  showSerialNumber = false,
  totalPendingIcon = null,
  expandable = false,
  isBold = false,
  isExpanded,
  onToggle,
  title,
  index,
  description,
  issuedDate,
  read,
  isDelivered = false,
  customStyleContainer,
  showDownloadAndViewIcons = false,
  onPressView,
  onPressDownload,
}) => {
  const handlePress = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    typeof onToggle == 'function' && onToggle();
  };
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.container, customStyleContainer]}
      onPress={handlePress}>
      {expandable && (
        <View style={styles.header}>
          <View style={styles.labelContainer}>
            {showSerialNumber && (
              <DMSansBold
                style={[
                  styles.serialNo,
                  isDelivered && {color: COLORS.darkBlue},
                ]}
                name={`${index + 1}.`}
              />
            )}
            <DMSansBold
              style={[
                styles.headerText,
                isDelivered && {color: COLORS.darkBlue},
              ]}
              name={title}
            />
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
              <DMSansBold
                style={[
                  styles.footerText,
                  isDelivered && {color: COLORS.darkBlue},
                ]}
                name={`Read: ${read}`}
              />
              <DMSansBold
                style={[
                  styles.footerText,
                  isDelivered && {color: COLORS.darkBlue},
                ]}
                name={`Issued Date: ${issuedDate}`}
              />
            </View>
          )}
        </>
      )}
      {(!expandable || isExpanded) && (
        <View style={styles.detailsContainer}>
          {details?.map((item, index) => {
            const isLastItem = index === details.length - 1;
            return (
              <View
                key={index}
                style={[
                  styles.detailRow,
                  isLastItem && isBold ? styles.lastItemRow : null,
                ]}>
                <View style={styles.labelContainer}>
                  {isLastItem && totalPendingIcon && (
                    <Image
                      source={totalPendingIcon}
                      style={styles.pendingIcon}
                    />
                  )}
                  {isLastItem && isBold ? (
                    <DMSansBold
                      style={[
                        styles.detail,
                        isDelivered && {color: COLORS.darkBlue},
                      ]}
                      name={item?.label}
                    />
                  ) : (
                    <DMSansMedium
                      style={[
                        styles.detail,

                        isDelivered && {color: COLORS.darkBlue},
                        item?.isHighlighted && {color: item?.color},
                      ]}
                      name={item?.label}
                    />
                  )}
                </View>
                {isLastItem && isBold ? (
                  <DMSansBold
                    style={[
                      styles.detail,

                      isDelivered && {color: COLORS.darkBlue},
                    ]}
                    name={item?.value}
                  />
                ) : (
                  <DMSansBold
                    style={[
                      styles.detail,
                      isDelivered && {color: COLORS.darkBlue},
                      item?.isHighlighted && {color: item?.color},
                    ]}
                    name={item?.value}
                  />
                )}
              </View>
            );
          })}
          {showDownloadAndViewIcons && (
            <View style={styles.labelContainer}>
              <TouchableOpacity
                onPress={onPressView}
                style={styles.downloadIcon}>
                <Image style={styles.download} source={icons.viewIcon} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onPressDownload}
                style={styles.downloadIcon}>
                <Image style={styles.download} source={icons.downloadIcon} />
              </TouchableOpacity>
            </View>
          )}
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
    borderStyle: 'dashed',
    paddingTop: vh * 1.5,
    width: '100%',
  },
  footerText: {
    color: COLORS.black,
    fontSize: vw * 3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vh * 0.5,
    paddingVertical: vw,
  },
  lastItemRow: {
    borderTopWidth: 1,
    borderColor: COLORS.borderColor,
    paddingTop: vh,
    borderStyle: 'dashed',
  },
  detail: {
    color: COLORS.black,
    fontSize: vw * 3.7,
  },
  pendingIcon: {
    width: vw * 4,
    height: vh * 2,
    marginRight: vw * 2,
  },
  downloadIcon: {
    height: vh * 3,
    width: vw * 10,
  },
  download: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
});
