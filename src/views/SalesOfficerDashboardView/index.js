import React from 'react';
import {ScrollView, View, TouchableOpacity, Image} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansMedium} from '../../components';
import {
  ProductWiseChart,
  QuotaOverviewChart,
  SaleOrdersChart,
  SalesPieChart,
  SingleOverview,
} from './components';
import {icons} from '../../assets';

const SalesOfficerDashboardView = ({
  data,
  newOrderData,
  approvedData,
  allocatedQuotaData,
  usedQuotaData,
  productWiseData,
  salesPieData,
  onPressTile,
  onPressDrawer,
}) => {
  return (
    <ScrollView style={styles.container}>
      <View
        style={[styles.row, {width: '100%', justifyContent: 'space-between'}]}>
        <DMSansBold style={styles.nameHeading} name={'Tahir Jamal'} />
        <TouchableOpacity onPress={onPressDrawer} style={styles.drawerView}>
          <Image style={styles.drawerIcon} source={icons.drawerIcon} />
        </TouchableOpacity>
      </View>
      <DMSansMedium style={styles.subHeading} name={'Sales Officer'} />
      <DMSansBold style={styles.nameHeading} name={'Order Overview'} />
      {data?.orderOverview?.map((item, index) => (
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
        onPress={() => onPressTile('QuotaSummary')}
        title={data?.quotaSummary?.title}
        icon={data?.quotaSummary?.icon}
      />

      <DMSansBold style={styles.nameHeading} name={'Notifications'} />
      <SingleOverview
        onPress={() => onPressTile('NewRequestSummary')}
        title={data?.notifications?.title}
        icon={data?.notifications?.icon}
      />

      <DMSansBold style={styles.heading} name={'Activity Summary'} />
      <SaleOrdersChart
        newOrderData={newOrderData}
        approvedData={approvedData}
      />
      <QuotaOverviewChart
        usedQuotaData={usedQuotaData}
        allocatedQuotaData={allocatedQuotaData}
      />
      <ProductWiseChart productWiseData={productWiseData} />
      <SalesPieChart salesPieData={salesPieData} />
    </ScrollView>
  );
};

export default SalesOfficerDashboardView;
