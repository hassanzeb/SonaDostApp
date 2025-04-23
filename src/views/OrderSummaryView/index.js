import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import React, {Fragment} from 'react';
import {
  ConfimrationModal,
  DetailsContainer,
  DMSansBold,
  DMSansRegular,
  DMSansSemiBold,
  Loading,
  LoadingModal,
  NoData,
} from '../../components';
import styles from './style';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {MessagesModal, SingleTermView, SuccessModal} from './component';

const OrderSummaryView = ({
  toggleAccordion,
  expandedOrder = true,
  fiData,
  fiDetails,
  orderDetails,
  handleCancel,
  handleSubmit,
  showSuccessModal,
  handleCloseModal,
  loading,
  onSelectFi,
  data,
  createOrderLoading = false,
  paymentTerms,
  selectedTerm,
  onPressTerm,
  onPressPaymentTermDropdDown,
  showDropDown,
  showMessagesModal,
  saleOrderResponce,
  onCloseMessageModal,
  selectedPercentage,
  message,
  copyToClipboard,
  orderNumber,
  showAskModal,
  onPressGenerateSalesOrder,
  onPressNo,
}) => {
  const flatListHeader = () => (
    <>
      <View style={styles.accordion}>
        <TouchableOpacity
          onPress={() => toggleAccordion(!expandedOrder)}
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
          ]}>
          <DMSansSemiBold style={styles.title} name="Order List" />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        {expandedOrder && (
          <DetailsContainer
            details={orderDetails}
            customStyleContainer={styles.accordionBody}
            isBold
          />
        )}
      </View>
      {data?.PaymentMode === '02' && (
        <Fragment>
          {paymentTerms?.length > 0 && (
            <Fragment>
              <DMSansSemiBold style={styles.header} name="Payment Terms" />
              <TouchableOpacity
                onPress={() => onPressPaymentTermDropdDown(!showDropDown)}
                activeOpacity={0.8}
                style={styles.pickerContaienr}>
                <DMSansRegular
                  style={styles.paymentTerms}
                  name={
                    selectedTerm
                      ? selectedTerm?.Description
                      : 'Select Payment Term'
                  }
                />
                <Image
                  style={styles.dropDownArrow}
                  source={icons.dropDownArrow}
                />
              </TouchableOpacity>
            </Fragment>
          )}
          {showDropDown &&
            paymentTerms?.length > 0 &&
            paymentTerms?.map((term, index) => (
              <SingleTermView
                term={term?.Pay_Term}
                selectedTerm={selectedTerm}
                onPressTerm={() => {
                  onPressTerm(term);
                  onPressPaymentTermDropdDown(false);
                }}
                name={term?.Description}
                key={index}
              />
            ))}
        </Fragment>
      )}
      <DMSansSemiBold
        style={styles.header}
        name={`Attach${data?.PaymentMode !== '01' ? '' : 'ed'} FI`}
      />
      {data?.PaymentMode !== '01' && fiData?.length > 0 && (
        <Fragment>
          <DMSansBold
            style={styles.completionText}
            name={`${selectedPercentage}% Completed`}
          />
          <View style={styles.progressBar}>
            <View
              style={[styles.filledBar, {width: `${selectedPercentage}%`}]}
            />
          </View>
        </Fragment>
      )}
    </>
  );

  const renderItem = ({item, index}) => {
    return (
      <View key={index} style={styles.accordion}>
        <TouchableOpacity
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
          ]}>
          <View style={styles.simpleRow}>
            {data?.PaymentMode !== '01' && (
              <TouchableOpacity
                onPress={() => onSelectFi(index)}
                style={[
                  styles.checkBoxView,
                  item?.Checked && {backgroundColor: COLORS.homeHeaderColor},
                ]}>
                <Image style={styles.tickIcon} source={icons.stepperTick} />
              </TouchableOpacity>
            )}
            <DMSansSemiBold
              style={styles.title}
              name={'Financial Instrument'}
            />
          </View>
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        <DetailsContainer
          onToggle={() => toggleAccordion(index)}
          isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
          details={fiDetails(item, index)}
          customStyleContainer={styles.accordionBody}
        />
      </View>
    );
  };

  return (
    <Fragment>
      {loading ? (
        <Loading />
      ) : (
        <View style={styles.container}>
          <FlatList
            ListHeaderComponent={flatListHeader}
            ListEmptyComponent={!loading && NoData}
            data={fiData}
            renderItem={renderItem}
            ListFooterComponent={loading && Loading}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.paddingBottom}
          />
        </View>
      )}
      {!loading && (
        <View style={styles.buttonContainer}>
          <LinearGradient
            colors={
              data?.PaymentMode !== '01'
                ? selectedPercentage !== 100
                  ? [COLORS.grey, COLORS.grey]
                  : COLORS.orangeGradient
                : COLORS?.orangeGradient
            }
            style={styles.next}>
            <TouchableOpacity
              disabled={
                data?.PaymentMode !== '01'
                  ? selectedPercentage !== 100
                    ? true
                    : false
                  : false
              }
              onPress={onPressGenerateSalesOrder}
              style={styles.nextButton}>
              <DMSansBold name="Generate Sales Order" style={styles.nextText} />
            </TouchableOpacity>
          </LinearGradient>
          <TouchableOpacity style={styles.cancel} onPress={handleCancel}>
            <DMSansBold style={styles.cancelText} name="Cancel" />
          </TouchableOpacity>
        </View>
      )}
      <SuccessModal
        orderNumber={orderNumber}
        copyToClipboard={copyToClipboard}
        message={message}
        show={showSuccessModal}
        handleClose={handleCloseModal}
      />
      <LoadingModal show={createOrderLoading} />
      <MessagesModal
        onClose={onCloseMessageModal}
        list={saleOrderResponce}
        show={showMessagesModal}
      />
      <ConfimrationModal
        show={showAskModal}
        onPressNo={onPressNo}
        onPressYes={handleSubmit}
        message={'Are you sure you want to generate sale order?'}
      />
    </Fragment>
  );
};

export default OrderSummaryView;
