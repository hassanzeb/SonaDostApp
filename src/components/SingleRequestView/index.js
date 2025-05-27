import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import DMSansMedium from '../DMSansMedium';
import DMSansBold from '../DMSansBold';
import {icons} from '../../assets';

const SingleRequestView = ({
  iconInCircleView,
  title,
  titleValue,
  topSideButtonName,
  leftIcon,
  leftTitle,
  leftTitleValue,
  rightTitle,
  rightTitleValue,
  circleColor,
  rightIcon,
  smallCirlceIcon,
  onPressButton,
  lastRowLeftTitle,
  lastRowLeftTitleValue,
  lastRowRightTitleValue,
  lastRowRightIcon,
  onPressLastRowRightButton,
  showLastRightButton,
  disableTopRightButton,
  titleStyle = {},
  topButtonIcon,
  topButtonIconTintColor,
  topButtonTextColor,
  topButtonColor,
  topSideButtonStyle,
  removeLastRow,
  lastRowLeftTitleStyle,
  lastRowRightIconStyle,
  lastLeftTitleStyle,
  date,
  showApproveRejectButtons = false,
  onPressApproveReject,
  smallCircleIconStyle,
}) => {
  return (
    <View style={styles.shadowContainer}>
      <LinearGradient
        style={styles.container}
        colors={[COLORS.summaryTopGradient, COLORS.white]}>
        <View style={[styles.row, {alignItems: 'flex-start'}]}>
          <View style={[styles.simpleRow, {width: '70%'}]}>
            <View style={styles.circleView}>
              <Image style={styles.iconInCircle} source={iconInCircleView} />
            </View>
            <View>
              <DMSansMedium
                style={[styles.title, titleStyle]}
                name={title ?? '--'}
              />
              <DMSansBold
                style={[styles.title, titleStyle]}
                name={titleValue ?? '--'}
              />
            </View>
          </View>
          {topSideButtonName && (
            <LinearGradient
              style={[styles.topSideButton, topSideButtonStyle]}
              colors={
                topButtonColor
                  ? topButtonColor
                  : disableTopRightButton
                  ? COLORS.disabledButton
                  : COLORS.buttonGradient
              }>
              <TouchableOpacity
                disabled={disableTopRightButton}
                onPress={onPressButton}
                activeOpacity={0.8}>
                <View style={styles.simpleRow}>
                  {topButtonIcon && (
                    <Image
                      style={[
                        styles.topButtonIconStyle,
                        {tintColor: topButtonIconTintColor},
                      ]}
                      source={topButtonIcon}
                    />
                  )}
                  <DMSansBold
                    style={[
                      styles.topSideButtonName,
                      {
                        color: topButtonTextColor
                          ? topButtonTextColor
                          : disableTopRightButton
                          ? COLORS.black + '88'
                          : COLORS.white,
                      },
                    ]}
                    name={topSideButtonName}
                  />
                </View>
              </TouchableOpacity>
            </LinearGradient>
          )}
        </View>
        {date && (
          <View style={[styles.simpleRow, styles.dateRow]}>
            <Image style={styles.dateIcon} source={icons.date} />
            <DMSansMedium
              style={[styles.leftTitleValue, {marginLeft: vw}]}
              name={`Date: ${date}`}
            />
          </View>
        )}
        <View style={styles.singleLineView} />
        <View style={styles.row}>
          <View style={styles.simpleRow}>
            <Image style={styles.leftIcon} source={leftIcon} />
            <View>
              <DMSansMedium style={styles.title} name={leftTitle ?? '--'} />
              <View style={styles.simpleRow}>
                {smallCirlceIcon && (
                  <View
                    style={[
                      styles.smallCirlceView,
                      {backgroundColor: circleColor},
                    ]}>
                    <Image
                      style={[styles.smallCirlceIcon, smallCircleIconStyle]}
                      source={smallCirlceIcon}
                    />
                  </View>
                )}
                <DMSansBold
                  style={[
                    styles.leftTitleValue,
                    !smallCirlceIcon && {marginLeft: vw * 2},
                  ]}
                  name={leftTitleValue}
                />
              </View>
            </View>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.simpleRow}>
            <Image style={styles.leftIcon} source={rightIcon} />
            <View>
              <DMSansMedium style={styles.title} name={rightTitle ?? '--'} />
              <View style={styles.simpleRow}>
                <DMSansBold
                  style={styles.leftTitleValue}
                  name={rightTitleValue}
                />
              </View>
            </View>
          </View>
        </View>
        {!removeLastRow && <View style={styles.singleLineView} />}
        <View style={styles.row}>
          <View style={[styles.simpleRow, {width: '50%'}]}>
            <DMSansMedium
              style={[styles.lastRowLeftTitle, lastLeftTitleStyle]}
              name={lastRowLeftTitle}
            />
            <DMSansBold
              style={[styles.lastRowLeftTitle, {marginLeft: vw}]}
              name={lastRowLeftTitleValue}
            />
          </View>
          {showLastRightButton && (
            <TouchableOpacity
              onPress={onPressLastRowRightButton}
              activeOpacity={0.8}
              style={styles.simpleRow}>
              <Image
                style={[styles.lastRowRightIcon, lastRowRightIconStyle]}
                source={lastRowRightIcon}
              />
              <DMSansBold
                style={[
                  styles.lastRowLeftTitle,
                  lastRowLeftTitleStyle && lastRowLeftTitleStyle,
                  {marginLeft: vw},
                ]}
                name={lastRowRightTitleValue}
              />
            </TouchableOpacity>
          )}
          {showApproveRejectButtons && (
            <View
              style={[styles.simpleRow, styles.approveRejectButtonsContainer]}>
              <TouchableOpacity
                onPress={() => onPressApproveReject('Approve')}
                style={styles.approveRejectButtons}>
                <Image style={styles.approveIcon} source={icons.stepperTick} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onPressApproveReject('Reject')}
                style={styles.approveRejectButtons}>
                <Image
                  style={[styles.approveIcon, {tintColor: COLORS.rejected}]}
                  source={icons.close}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </LinearGradient>
    </View>
  );
};
export default SingleRequestView;

const styles = StyleSheet.create({
  shadowContainer: {
    backgroundColor: COLORS.white,
    borderRadius: vw * 3,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    marginVertical: vh,
  },
  container: {
    paddingHorizontal: vw * 3,
    paddingVertical: vh * 2,
    borderRadius: vw * 3,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  simpleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleView: {
    height: vw * 9,
    width: vw * 9,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: (vw * 9) / 2,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  iconInCircle: {
    height: '60%',
    width: '60%',
    resizeMode: 'contain',
  },
  title: {
    fontSize: vh * 1.5,
    marginLeft: vw * 2,
    textAlign: 'left',
    marginVertical: vh * 0.2,
  },
  topSideButton: {
    borderRadius: vw * 4,
    paddingVertical: vh * 0.4,
    paddingHorizontal: vw * 3,
  },
  topSideButtonName: {
    fontSize: vh * 1.4,
    color: COLORS.white,
  },
  topButtonIconStyle: {
    height: vh * 1.28,
    width: vw * 5,
    resizeMode: 'contain',
  },
  singleLineView: {
    width: '100%',
    height: vh * 0.2,
    marginVertical: vh,
    backgroundColor: COLORS.borderColor,
  },
  leftIcon: {
    height: vh * 3,
    width: vw * 6,
    resizeMode: 'contain',
  },
  smallCirlceView: {
    marginLeft: vw * 2,
    height: vw * 3.2,
    width: vw * 3.2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.darkGreen,
    borderRadius: (vw * 3.2) / 2,
  },
  smallCircleIcon: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  leftTitleValue: {
    fontSize: vh * 1.5,
    marginLeft: vw,
  },
  verticalLine: {
    width: vw * 0.4,
    height: vh * 2,
    backgroundColor: COLORS.borderColor,
  },
  smallCirlceIcon: {
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  lastRowLeftTitle: {
    fontSize: vh * 1.45,
    textAlign: 'left',
  },
  lastRowRightIcon: {
    height: vh * 2,
    width: vw * 5,
    resizeMode: 'contain',
  },
  dateRow: {
    marginTop: vh * 0.5,
  },
  dateIcon: {
    height: vh * 2.5,
    width: vw * 6.5,
    resizeMode: 'contain',
  },
  approveRejectButtons: {
    width: '15%',
    marginLeft: vw * 3,
    height: vh * 3,
  },
  approveIcon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    tintColor: COLORS.approved,
  },
  approveRejectButtonsContainer: {
    width: '50%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
});
