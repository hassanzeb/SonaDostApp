import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import {SingleDashboardCard} from './components';
import {Loading} from '../../components';

const DashboardView = ({data, onPressMenu, loading}) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {loading ? (
        <Loading />
      ) : (
        <>
          <View style={styles.cardContainer}>
            {data?.map((item, index) => (
              <SingleDashboardCard
                onPress={() => onPressMenu(item?.to, item)}
                key={index}
                count={item?.count}
                label={item?.label}
                description={item?.description}
                showUnit={item?.showUnit}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
};
export default DashboardView;
