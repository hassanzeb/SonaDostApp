import React from 'react';
import {
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Button,
  DetailsContainer,
  DMSansMedium,
  DMSansSemiBold,
} from '../../components';
import styles from './styles';
import {icons} from '../../assets';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../theme/colors';

const RequestForApprovalView = ({
  data,
  isOrderExpanded,
  getOrderDetails,
  getDealerDetails,
  toggleAccordion,
}) => {

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        <DMSansSemiBold style={styles.remarksTitle} name={'Dealer Details'} />
        <View style={styles.detailsContainer}>
          {getDealerDetails.map((item, index) => (
            <View key={index} style={styles.detailRow}>
              <DMSansMedium style={styles.label} name={item.label} />
              {item.isLink ? (
                <TouchableOpacity style={styles.linkContainer}>
                  <Image source={icons.eyeIcon} style={styles.pendingIcon} />
                  <DMSansMedium style={styles.label} name={item.value} />
                </TouchableOpacity>
              ) : (
                <DMSansMedium style={styles.label} name={item.value} />
              )}
            </View>
          ))}
        </View>
        <DMSansSemiBold style={styles.remarksTitle} name={'Order Details'} />
        <DetailsContainer
          title={'Order List'}
          details={getOrderDetails}
          onToggle={() => toggleAccordion()}
          isExpanded={isOrderExpanded}
          expandable
          isBold
        />
        <DMSansSemiBold style={styles.remarksTitle} name={'Remarks'} />
        <View>
          <TextInput
            multiline
            style={styles.remarksInput}
            value="Add Boron as well with quantity 100 Bag then your request will be approved."
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRowContainer}>
          <LinearGradient
            style={styles.button}
            colors={COLORS.approvedButtonGradient}>
            <Button
              onPress={() => {}}
              buttonName={'Approve'}
              containerStyle={styles.customButton}
            />
          </LinearGradient>
          <LinearGradient
            colors={COLORS.rejectedButtonGradient}
            style={styles.button}>
            <Button
              onPress={() => {}}
              buttonName={'Reject'}
              containerStyle={styles.customButton}
            />
          </LinearGradient>
        </View>
        <LinearGradient style={styles.button} colors={COLORS.orangeGradient}>
          <Button
            onPress={() => {}}
            buttonName={'Save'}
            containerStyle={styles.customButton}
          />
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

export default RequestForApprovalView;
