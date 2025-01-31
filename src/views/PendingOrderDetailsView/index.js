import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DMSansSemiBold, IconButton} from '../../components';
import {icons} from '../../assets';
import {SingleView} from './components';

const PendingOrderDetailsView = ({
  ordersData,
  expandedOrders,
  toggleAccordion,
}) => {
  const renderItem = ({item}) => {
    const isExpanded = expandedOrders[item.id];
    const details = [
      {label: 'Order Number:', value: item.orderNumber},
      {label: 'Date:', value: item.date},
      {label: 'Quantity:', value: item.quantity},
      {label: 'Deliver:', value: item.deliver},
      {label: 'Pending:', value: item.pending},
      {label: 'Total Pending Quantity', value: item.totalPending, isBold: true},
    ];

    return (
      <SingleView
        item={item}
        isExpanded={item?.isOpen}
        details={details}
        toggleAccordion={toggleAccordion}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={ordersData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
      <DMSansSemiBold
        style={styles.timestamp}
        name={'As on January 22, 2025 11:24:48 AM'}
      />

      <IconButton
        buttonName={'Back'}
        icon={icons.forwardArrow}
        containerStyle={styles.button}
      />
    </View>
  );
};

export default PendingOrderDetailsView;
