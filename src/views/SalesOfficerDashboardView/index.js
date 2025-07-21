import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium} from '../../components';
import {ProductWiseChart, SalesPieChart, SingleOverview} from './components';
const SalesOfficerDashboardView = ({
  data,
  productWiseData,
  salesPieData,
  onPressTile,
  user,
  onPressBar,
  loading,
}) => {
  return (
    <View showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={[styles.row, styles.alignOnRight]}>
        <DMSansBold style={styles.nameHeading} name={user?.NAME ?? '--'} />
      </View>
      <DMSansMedium
        style={styles.subHeading}
        name={`${user?.DESIG} - ${user?.DIST}`}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <DMSansBold
          style={styles.nameHeading}
          name={'Order Request Overview'}
        />
        {!loading &&
          data?.orderOverview?.map((item, index) => (
            <SingleOverview
              onPress={() => onPressTile(item)}
              key={index}
              title={item?.title}
              value={item?.value}
              percentage={item?.percentage}
              duration={item?.duration}
              icon={item?.icon}
              showCount={item?.title !== 'Other Requests'}
            />
          ))}
        <DMSansBold style={styles.nameHeading} name={'Quota Overview'} />
        <SingleOverview
          showCount={false}
          onPress={() => onPressTile({to: data?.quotaSummary?.to})}
          title={data?.quotaSummary?.title}
          icon={data?.quotaSummary?.icon}
        />

        <DMSansBold style={styles.nameHeading} name={'SO Journey Overview'} />
        <SingleOverview
          showCount={false}
          onPress={() => onPressTile({to: data?.soJourney?.to})}
          title={data?.soJourney?.title}
          icon={data?.soJourney?.icon}
        />

        {(productWiseData?.length > 0 || salesPieData?.length > 0) && (
          <DMSansBold style={styles.heading} name={'Activity Summary'} />
        )}
        {productWiseData?.length > 0 && (
          <ProductWiseChart
            onPressBar={onPressBar}
            productWiseData={productWiseData}
          />
        )}
        {salesPieData?.length > 0 && (
          <SalesPieChart salesPieData={salesPieData} />
        )}
      </ScrollView>
    </View>
  );
};

export default SalesOfficerDashboardView;
