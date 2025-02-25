import React from 'react'
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';
import { DMSansBold, InputField } from '../../components';

const TopUpRequestView = ({data}) => {
    const renderItem = ({item, index}) => {
        return (
          <SummaryContainer
            key={index}
            title={'Request ID'}
            subtitle={item?.requestId}
            status={'Pay Here'}
            statusColor={item?.status === 'Paid' ? COLORS.darkGrey : COLORS.view}
            details={[
              {
                label: 'Payment Status',
                value: item?.status,
                icon: icons.quota,
              },
              {
                label: 'Amount',
                value: item?.amount,
                icon: icons.coins,
              },
            ]}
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
     <DMSansBold style={styles.title} name={'Top Up Payments'}/>
       <FlatList
      data={data}
      keyExtractor={(item) => item?.id}
      renderItem={renderItem}
    />
    </View>
  )
}

export default TopUpRequestView