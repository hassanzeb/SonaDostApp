import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, DMSansSemiBold, IconButton} from '../../components';
import {icons} from '../../assets';

const PendingOrderDetailsView = ({
  ordersData,
  pendingDetails,
  toggleAccordion,
}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        details={pendingDetails(item)}
        onToggle={() => toggleAccordion(index)}
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
        title={item?.title}
      />
    );
  };
  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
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
