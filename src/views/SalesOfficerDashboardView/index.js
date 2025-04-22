import React from 'react';
import {ScrollView, View, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium, LoadingModal} from '../../components';
import {
  ProductWiseChart,
  SaleOrdersChart,
  SalesPieChart,
  SingleOverview,
} from './components';
import {icons} from '../../assets';
const SalesOfficerDashboardView = ({
  data,
  newOrderData,
  approvedData,
  productWiseData,
  salesPieData,
  onPressTile,
  onPressDrawer,
  user,
  loading,
}) => {
  return (
    <View showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={[styles.row, styles.alignOnRight]}>
        <DMSansBold style={styles.nameHeading} name={user?.NAME ?? '--'} />
        <TouchableOpacity onPress={onPressDrawer} style={styles.drawerView}>
          <Image style={styles.drawerIcon} source={icons.drawerIcon} />
        </TouchableOpacity>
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
            />
          ))}
        <DMSansBold style={styles.nameHeading} name={'Quota Overview'} />
        <SingleOverview
          showCount={false}
          onPress={() => onPressTile({to: 'QuotaSummary'})}
          title={data?.quotaSummary?.title}
          icon={data?.quotaSummary?.icon}
        />

        {(productWiseData?.length > 0 || salesPieData?.length > 0) && (
          <DMSansBold style={styles.heading} name={'Activity Summary'} />
        )}
        {/* <SaleOrdersChart
        newOrderData={newOrderData}
        approvedData={approvedData}
      /> */}

        {productWiseData?.length > 0 && (
          <ProductWiseChart productWiseData={productWiseData} />
        )}
        {salesPieData?.length > 0 && (
          <SalesPieChart salesPieData={salesPieData} />
        )}
      </ScrollView>

      <LoadingModal show={loading} />
    </View>
  );
};

export default SalesOfficerDashboardView;
