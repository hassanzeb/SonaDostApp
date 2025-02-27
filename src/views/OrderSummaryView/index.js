import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DetailsContainer, DMSansBold, DMSansSemiBold} from '../../components';
import styles from './style';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';
import {SuccessModal} from './component';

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
  orderNumber,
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
      <DMSansSemiBold style={styles.header} name="Attached FI" />
    </>
  );

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.accordion}>
        <TouchableOpacity
          style={[
            styles.headerRow,
            expandedOrder ? styles.expandedAccordion : null,
          ]}>
          <DMSansSemiBold
            style={styles.title}
            name={`Instrument Number: ${'123154798'}`}
          />
          <Image
            source={expandedOrder ? icons.upIcon : icons.downIcon}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        <DetailsContainer
          onToggle={() => toggleAccordion(index)}
          isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
          details={fiDetails(item)}
          customStyleContainer={styles.accordionBody}
        />
      </View>
    );
  };

  return (
    <>
      <View style={styles.container}>
        <FlatList
          ListHeaderComponent={flatListHeader}
          data={fiData}
          keyExtractor={item => item?.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.paddingBottom}
        />
      </View>
      <View style={styles.buttonContainer}>
        <LinearGradient colors={COLORS?.orangeGradient} style={styles.next}>
          <TouchableOpacity onPress={handleSubmit} style={styles.nextButton}>
            <DMSansBold name="Generate Sales Order" style={styles.nextText} />
          </TouchableOpacity>
        </LinearGradient>
        <TouchableOpacity style={styles.cancel} onPress={handleCancel}>
          <DMSansBold style={styles.cancelText} name="Cancel" />
        </TouchableOpacity>
      </View>
      <SuccessModal
        show={showSuccessModal}
        orderNumber={orderNumber}
        handleClose={handleCloseModal}
      />
    </>
  );
};

export default OrderSummaryView;
