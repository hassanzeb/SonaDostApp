import React from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import {DMSansSemiBold, InputField} from '../../components';
import {RemarksModal} from './component';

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
        statusColor={
          item?.status === 'Approved' ? COLORS.view : COLORS.darkGrey
        }
        handlePress={onPressOrderNow}
        details={[
          {
            label: 'Order Status',
            value: item?.status,
            icon: icons.order,
          },
          {
            label: 'Amount',
            value: item?.amount,
            icon: icons.coins,
          },
        ]}
        onPressRemarks={() => onPressRemarks(index)}
        remarks={
          item?.status === 'Approved' ? COLORS.remarksApproved : COLORS.remarks
        }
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
            style={[
              styles.button,
              selectedStatus === status && styles.activeButton,
            ]}
            onPress={() => setSelectedStatus(status)}>
            <DMSansSemiBold
              style={
                selectedStatus === status
                  ? styles.activeText
                  : styles.buttonText
              }
              name={status}
            />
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
