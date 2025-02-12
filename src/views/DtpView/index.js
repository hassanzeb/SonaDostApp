import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, IconButton} from '../../components';
import {icons} from '../../assets';

const DtpView = ({data, getF1Details, toggleAccordion}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={item?.title}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen == undefined ? true : item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
      <IconButton
        containerStyle={styles.iconButton}
        icon={icons.forwardArrow}
        buttonName={'Back'}
      />
    </View>
  );
};

export default DtpView;
