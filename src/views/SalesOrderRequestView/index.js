import React from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansSemiBold, InputField} from '../../components';
import {RemarksModal} from './component';
import LinearGradient from 'react-native-linear-gradient';

const SalesOrderRequestView = ({
  filteredData,
  setSelectedStatus,
  selectedStatus,
  onPressOrderNow,
  onPressRemarks,
  remarksDetails,
  handleCloseModal,
  showRemarksModal,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <SummaryContainer
        key={index}
        title={'Request ID'}
        subtitle={item?.requestId}
        product={item?.product}
        status={'Order Now'}
        disabled={item?.status !== 'Approved'}
        statusColor={item?.status === 'Approved' ? 'gradient' : COLORS.darkGrey}
        handlePress={onPressOrderNow}
        details={[
          {
            label: 'Order Status',
            value: item?.status,
            icon: icons.order,
            paymentIcon:
              item?.status === 'Approved'
                ? icons.tickCircle
                : item?.status === 'Pending'
                ? icons?.pending
                : icons?.rejected,
          },
          {
            label: 'Amount',
            value: item?.amount,
            icon: icons.coins,
          },
        ]}
        onPressRemarks={() => onPressRemarks(index)}
        remarks={item?.status}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <InputField
          setIcon={icons.searchIcon}
          placeholder="Search"
          containerStyle={styles.search}
        />
      </View>
      <View style={styles.buttonContainer}>
        {['Pending', 'Approved', 'Rejected'].map(status => (
          <TouchableOpacity
            key={status}
            onPress={() => setSelectedStatus(status)}>
            {selectedStatus === status ? (
              <LinearGradient
                style={styles.gradientButton}
                colors={COLORS.gradientButton}>
                <DMSansSemiBold style={styles.activeText} name={status} />
              </LinearGradient>
            ) : (
              <View style={styles.button}>
                <DMSansSemiBold style={styles.buttonText} name={status} />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        key="saleOrderRequestList"
        data={filteredData}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />
      <RemarksModal
        show={showRemarksModal}
        data={remarksDetails}
        handleClose={handleCloseModal}
      />
    </View>
  );
};

export default SalesOrderRequestView;
