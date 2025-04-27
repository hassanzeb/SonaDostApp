import React, {Fragment} from 'react';
import {Image, TextInput, TouchableOpacity, View} from 'react-native';
import {
  Button,
  ConfimrationModal,
  DetailsContainer,
  DMSansMedium,
  DMSansSemiBold,
  Loading,
  LottieLoader,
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
  data,
  approveRejectLoading,
  showModal,
  onCloseModal,
  handleNavigate,
  message,
  onPressYes,
  handleConfirmation,
  confirmationModal,
  onPressEdit,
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
          <View style={styles.spaceBetweenRow}>
            <DMSansSemiBold
              style={styles.remarksTitle}
              name={'Order Details'}
            />
            {data?.Status == '01' && (
              <TouchableOpacity
                onPress={onPressEdit}
                style={styles.editContainer}
                activeOpacity={0.8}>
                <Image style={styles.editIcon} source={icons.edit} />
              </TouchableOpacity>
            )}
          </View>
          <DetailsContainer
            title={'Order List'}
            details={getOrderDetails}
            onToggle={() => toggleAccordion()}
            isExpanded={isOrderExpanded}
            expandable
            isBold
          />
          <DMSansSemiBold
            style={[
              styles.remarksTitle,
              data?.Status !== '01' && {color: COLORS.black + '22'},
            ]}
            name={'Remarks'}
          />
          <View>
            <TextInput
              editable={data?.Status == '01'}
              placeholderTextColor={
                COLORS.black + `${data?.Status == '02' ? '22' : '88'}`
              }
              onChangeText={onChangeText}
              multiline
              maxLength={80}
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
                    onPress={() =>
                      handleConfirmation({
                        type: 'accept',
                        show: true,
                        status: '02',
                      })
                    }
                    buttonName={'Approve'}
                    containerStyle={styles.customButton}
                  />
                </LinearGradient>
                <LinearGradient
                  colors={COLORS.rejectedButtonGradient}
                  style={styles.button}>
                  <Button
                    onPress={() =>
                      handleConfirmation({
                        type: 'reject',
                        show: true,
                        status: '03',
                      })
                    }
                    buttonName={'Reject'}
                    containerStyle={styles.customButton}
                  />
                </LinearGradient>
              </View>

              <LinearGradient
                style={[styles.button, {width: '100%', marginTop: 0}]}
                colors={COLORS.orangeGradient}>
                <Button
                  onPress={() => {
                    handleConfirmation({
                      type: 'remarks',
                      show: true,
                    });
                  }}
                  buttonName={'Save'}
                  containerStyle={styles.customButton}
                />
              </LinearGradient>
            </Fragment>
          )}
        </View>
      )}
      <LottieLoader show={remarksLoading || approveRejectLoading} />
      <SuccessModal
        handleClose={onCloseModal}
        message={message}
        show={showModal}
      />
      <ConfimrationModal
        message={
          confirmationModal?.type === 'accept'
            ? 'Are you sure you want to approve this request'
            : confirmationModal?.type === 'reject'
            ? 'Are you sure you want to reject this request'
            : 'Are you sure you want  to add remarks'
        }
        onPressNo={() => handleConfirmation({show: false})}
        onPressYes={() => {
          handleConfirmation({show: false});
          onPressYes();
        }}
        show={confirmationModal?.show}
      />
    </KeyboardAwareScrollView>
  );
};

export default RequestForApprovalView;
