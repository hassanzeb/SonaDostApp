import React from 'react';
import { View, FlatList } from 'react-native';
import styles from './styles';
import { IconButton } from '../../components';
import { SingleView } from './components';
import { icons } from '../../assets';

const NewOrdersView = ({ newOrdersData, expandedOrders, toggleAccordion }) => {
  const renderItem = ({ item, index }) => {
    const isExpanded = expandedOrders[item.id];
    const details = [
      { label: 'Order Number:', value: item.orderNumber },
      { label: 'Location:', value: item.location },
      { label: 'Created Date:', value: item.createdDate },
      { label: 'Quantity:', value: item.quantity },
      { label: 'Issued Date:', value: item.issuedDate },
      { label: 'Read:', value: item.read, isBold: true },
    ];
    return (
      <SingleView
      item={item}
        isExpanded={isExpanded}
        details={details}
        index={index}
        toggleAccordion={toggleAccordion}
        />
    )
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={newOrdersData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
      <IconButton
        buttonName={'Back'}
        icon={icons.forwardArrow}
        containerStyle={styles.button}
      />
    </View>
  );
};

export default NewOrdersView;
