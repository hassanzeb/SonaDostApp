import React from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {DMSansBold, DMSansRegular, Loading, NoData} from '../../components';
import SingleTaxCertificateView from './component/SingleTaxCertificateView';

const FfcView = ({data, toggleTab, tab, loading, onPressOpenLink}) => {
  const renderItem = ({item, index}) => (
    <SingleTaxCertificateView
      onPressLink={() => onPressOpenLink(item?.LINK)}
      key={index}
      data={item?.VALID}
    />
  );
  const flatListHeader = () => (
    <View style={styles.headerContainer}>
      <DMSansBold
        name={
          tab === 'ffc'
            ? 'FFC Tax Exemption Certificates'
            : 'Agri Tech Tax Exemption Certificates'
        }
        style={styles.englishHeader}
      />
      <DMSansBold name="ٹیکس استثنیٰ سرٹیفیکیٹس" style={styles.urduHeader} />
    </View>
  );

  const flatListFooter = () => (
    <View style={styles.container}>
      <View style={styles.taxObligationContainer}>
        <DMSansBold
          style={styles.taxHeading}
          name="Income tax withholding obligation under Section 153 of the income Tax Ordinance 2001"
        />
        <View style={styles.taxContainer}>
          <DMSansRegular style={styles.tax} name="1." />
          <DMSansRegular
            style={styles.tax}
            name="No tax withholding is required on transactions relating to imported products - “FFC DAP”, “FFC SOP (G)”, “FFC MOP”, “SONA BORON” and “SONA ZINC (G)” in accordance with Section 153 (5) (a) and Clause 47A of Part IV of the Second Schedule to the Income Tax Ordinance 2001 (the Ordinance), as income tax under section 148 of the Ordinance is paid at import stage by FFC."
          />
        </View>
        <View style={styles.taxContainer}>
          <DMSansRegular style={styles.tax} name="2." />
          <DMSansRegular
            style={styles.tax}
            name="Only withholding agents prescribed under the law are obligated to withhold income tax under Section 153 of the Ordinance. An individual or association of persons, having turnover (total turnover from all business) of one hundred million rupees or above in any of the preceding tax years is prescribed as withholding agent. Customers having lower turnover are not required to withhold income tax under the Ordinance."
          />
        </View>
      </View>
    </View>
  );

  return (
    <View>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={
            tab === 'ffc'
              ? styles.activeTabContainer
              : styles.inActiveTabContainer
          }
          onPress={() => toggleTab('ffc')}>
          <DMSansBold name="FFC" style={styles.tabText} />
        </TouchableOpacity>
        <TouchableOpacity
          style={
            tab === 'agri'
              ? styles.activeTabContainer
              : styles.inActiveTabContainer
          }
          onPress={() => {
            toggleTab('agri');
          }}>
          <DMSansBold name="Agri Tech" style={styles.tabText} />
        </TouchableOpacity>
      </View>

      <FlatList
        renderItem={renderItem}
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => index?.toString()}
        ListHeaderComponent={flatListHeader}
        ListFooterComponent={
          loading ? Loading : data?.length > 0 && flatListFooter
        }
        ListEmptyComponent={!loading && NoData}
        contentContainerStyle={styles.seperator}
      />
    </View>
  );
};
export default FfcView;
