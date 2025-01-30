import React from 'react';
import {View, FlatList, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {
  Button,
  DMSansBold,
  DMSansMedium,
  DMSansSemiBold,
} from '../../components';
import {icons} from '../../assets';

const PendingOrderDetailsView = ({
  ordersData,
  expandedOrders,
  toggleAccordion,
}) => {
  const renderDetail = (label, value, isBold = false) => {
    const TextComponent = isBold ? DMSansBold : DMSansMedium;
    return (
      <View style={styles.detailRow}>
        <TextComponent style={styles.detailLabel} name={label} />
        <TextComponent style={styles.detailValue} name={value} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={ordersData}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => {
          const isExpanded = expandedOrders.includes(item.id);
          return (
            <TouchableOpacity
              onPress={() => toggleAccordion(item.id)}
              style={styles.accordion}>
              <View style={styles.headerRow}>
                <DMSansSemiBold style={styles.title} name={item.title} />
                <Image
                  source={isExpanded ? icons.upIcon : icons.downIcon}
                  style={styles.icon}
                />
              </View>

              {isExpanded && (
                <View style={styles.detailsContainer}>
                  {renderDetail('Order Number:', item.orderNumber)}
                  {renderDetail('Date:', item.date)}
                  {renderDetail('Quantity:', item.quantity)}
                  {renderDetail('Deliver:', item.deliver)}
                  {renderDetail('Pending:', item.pending)}
                  {renderDetail(
                    'Total Pending Quantity:',
                    item.totalPending,
                    true,
                  )}
                </View>
              )}
            </TouchableOpacity>
          );
        }}
      />
      <DMSansSemiBold
        style={styles.timestamp}
        name={'As on January 22, 2025 11:24:48 AM'}
      />

      <Button containerStyle={styles.button} buttonName={'Back'} />
    </View>
  );
};

export default PendingOrderDetailsView;
