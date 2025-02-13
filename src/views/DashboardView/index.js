import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import { SingleDashboardCard } from './components';

const DashboardView = ({data}) => {
  return (
    <View style={styles.container}>

      <View style={styles.cardContainer}>
      {data.map((item, index) => (
        <SingleDashboardCard key={index} 
        count={item?.count}
        label={item?.label}
        description={item?.description}
        showUnit={item?.showUnit} 
        />
      ))}
      </View>
    </View>
  );  
};
export default DashboardView;
