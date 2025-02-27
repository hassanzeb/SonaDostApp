import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import {
  TableView,
  DMSansSemiBold,
  NotoNastaliqSemiBold,
  DMSansBold,
  InputField,
} from '../../components';
import {PieChart} from 'react-native-gifted-charts';
import {Text as SvgText, TSpan} from 'react-native-svg';
import {vh, vw} from '../../theme/dimenstion';
import {COLORS} from '../../theme/colors';
import {icons} from '../../assets';

const PendingOrdersView = ({
  headers,
  onPressEyeIcon,
  data,
  loading,
  getSum,
  chartData,
}) => {
  const renderLabel = props => {
    return (
      <View style={[styles.legendlabel]}>
        <SvgText
          x="0"
          y="-2%"
          fontSize={vw * 3}
          fontWeight="400"
          textAnchor="middle">
          <TSpan fill={COLORS.black + 88} x="0" dy="0">
            {props?.label}
          </TSpan>
          <TSpan
            fill={props?.color}
            x="0"
            dy="1.2em">{`${props?.value} ${props?.percentage}`}</TSpan>
        </SvgText>
      </View>
    );
  };

  const headerComponent = () => {
    return (
      <>
        <NotoNastaliqSemiBold
          name={'تفصیل دیکھنے کیلئے کسی عنوان پر ٹیپ کریں'}
          style={styles.totalText}
        />

        <InputField
          setIcon={icons.searchIcon}
          placeholder="Search"
          containerStyle={styles.search}
        />

        <View style={styles.pieChart}>
          <DMSansBold
            name="Pending orders by products"
            style={styles.chartLabel}
          />
          <View style={styles.divider} />
          <PieChart
            data={chartData}
            radius={80}
            extraRadius={80}
            shadow={true}
            shadowWidth={vh * 2}
            strokeDashArray={1}
            showText
            showExternalLabels={true}
            labelLineConfig={{length: 26, tailLength: vw * 2}}
            externalLabelComponent={props => renderLabel(props)}
          />
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <TableView
        onPressDetails={onPressEyeIcon}
        headers={headers}
        data={data}
        loading={loading}
        headerComponent={headerComponent}
      />
      {!loading && (
        <View style={styles.footer}>
          <DMSansSemiBold style={styles.totalText} name={'Total (MT)'} />
          <DMSansSemiBold style={styles.totalText} name={getSum()} />
        </View>
      )}
    </View>
  );
};

export default PendingOrdersView;
