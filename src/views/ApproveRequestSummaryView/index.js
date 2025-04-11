import React from 'react'
import {FlatList, View} from 'react-native';
import SummaryContainer from '../../components/SummaryContainer';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';
import styles from './styles';

const ApproveRequestSummaryView = ({data}) => {
    const renderItem = ({item, index}) => (
        <SummaryContainer
        key={index}
        requestId={item?.requestId}
        subtitle={item?.dealerName}
        product={item?.product}
        balanceQuota={item?.balanceQuota}
        status={item?.status}
        statusColor={item?.status === 'Approved' ? COLORS.approved : COLORS.rejected}
        details={[
            { label: 'Product Quality', value: item?.productQuality, icon: icons.quota },
            { label: 'Amount', value: item?.amount, icon: icons.coins },
        ]}
        />
    );
  return (
    <View style={styles.container}>
    <FlatList
    data={data}
    keyExtractor={(item) => item?.id}
    renderItem={renderItem}
  />
  </View>
  )
}

export default ApproveRequestSummaryView