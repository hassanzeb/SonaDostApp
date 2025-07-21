import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {SingleOverview} from '../SalesOfficerDashboardView/components';
import {icons} from '../../assets';

const OtherRequestsView = ({onPressTile}) => {
  return (
    <View style={styles.container}>
      <SingleOverview
        onPress={() => onPressTile('02')}
        title={'Approved Requests'}
        icon={icons.approvedRequest}
        showCount={false}
      />
      <SingleOverview
        onPress={() => onPressTile('03')}
        title={'Rejected Requests'}
        icon={icons.rejectedRequest}
        showCount={false}
      />
      <SingleOverview
        onPress={() => onPressTile('05')}
        title={'Expired Requests'}
        icon={icons.expire}
        showCount={false}
      />
    </View>
  );
};

export default OtherRequestsView;
