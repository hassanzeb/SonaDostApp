import React, {Fragment} from 'react';
import {Image, TextInput, TouchableOpacity, View} from 'react-native';
import {
  Button,
  DetailsContainer,
  DMSansMedium,
  DMSansSemiBold,
  Loading,
  LoadingModal,
  SuccessModal,
} from '../../components';
import styles from './styles';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const RequestForApprovalView = ({
  isOrderExpanded,
  getOrderDetails,
  getDealerDetails,
  toggleAccordion,
  loading,
  remarksLoading,
  onChangeText,
  onPressSave,
  data,
  onPressApproveReject,
  approveRejectLoading,
  showModal,
  onCloseModal,
  handleNavigate,
  message,
}) => {
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      contentContainerStyle={styles.paddingBottom}
      showsVerticalScrollIndicator={false}>
      {loading ? (
        <Loading />
      ) : (
        <View style={styles.container}>
          <DMSansSemiBold style={styles.remarksTitle} name={'Dealer Details'} />
          <View style={styles.detailsContainer}>
            {getDealerDetails?.map((item, index) => (
              <View key={index} style={styles.detailRow}>
                <DMSansMedium style={styles.label} name={item.label} />
                {item?.isLink ? (
                  <TouchableOpacity
                    onPress={handleNavigate}
                    style={styles.linkContainer}>
                    <Image source={icons.eyeIcon} style={styles.pendingIcon} />
                    <DMSansMedium style={styles.label} name={item.value} />
                  </TouchableOpacity>
                ) : (
                  <DMSansMedium style={styles.label} name={item.value} />
                )}
              </View>
            ))}
          </View>
          <DMSansSemiBold style={styles.remarksTitle} name={'Order Details'} />
          <DetailsContainer
            title={'Order List'}
            details={getOrderDetails}
            onToggle={() => toggleAccordion()}
            isExpanded={isOrderExpanded}
            expandable
            isBold
          />
          <DMSansSemiBold style={styles.remarksTitle} name={'Remarks'} />
          <View>
            <TextInput
              editable={data?.Status == '01'}
              placeholderTextColor={
                COLORS.black + `${data?.Status == '02' ? '22' : '88'}`
              }
              onChangeText={onChangeText}
              multiline
              value={data?.Remarks}
              placeholder="Enter Remarks"
              style={[
                styles.remarksInput,
                data?.Status === '02' && {color: COLORS.black + '44'},
              ]}
            />
          </View>
          {data?.Status === '01' && (
            <Fragment>
              <View style={styles.buttonRowContainer}>
                <LinearGradient
                  style={styles.button}
                  colors={COLORS.approvedButtonGradient}>
                  <Button
                    onPress={() => onPressApproveReject('02')}
                    buttonName={'Approve'}
                    containerStyle={styles.customButton}
                  />
                </LinearGradient>
                <LinearGradient
                  colors={COLORS.rejectedButtonGradient}
                  style={styles.button}>
                  <Button
                    onPress={() => onPressApproveReject('03')}
                    buttonName={'Reject'}
                    containerStyle={styles.customButton}
                  />
                </LinearGradient>
              </View>

              <LinearGradient
                style={[styles.button, {width: '100%', marginTop: 0}]}
                colors={COLORS.orangeGradient}>
                <Button
                  onPress={onPressSave}
                  buttonName={'Save'}
                  containerStyle={styles.customButton}
                />
              </LinearGradient>
            </Fragment>
          )}
        </View>
      )}
      <LoadingModal show={remarksLoading || approveRejectLoading} />
      <SuccessModal
        handleClose={onCloseModal}
        message={message}
        show={showModal}
      />
    </KeyboardAwareScrollView>
  );
};

export default RequestForApprovalView;
