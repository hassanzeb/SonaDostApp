import React from 'react';
import {View, FlatList} from 'react-native';
import styles from './styles';
import {DetailsContainer, Loading, NoData} from '../../components';

const DtpView = ({data, getF1Details, toggleAccordion, loading}) => {
  const renderItem = ({item, index}) => {
    return (
      <DetailsContainer
        expandable
        showSerialNumber
        title={item?.PROD ?? '--'}
        details={getF1Details(item)}
        index={index}
        description={item?.description}
        read={item?.read}
        onToggle={() => toggleAccordion(index)}
        issuedDate={item?.issuedDate}
        isExpanded={item?.isOpen === undefined ? true : item?.isOpen}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={loading && Loading}
      />
    </View>
  );
};

export default DtpView;
