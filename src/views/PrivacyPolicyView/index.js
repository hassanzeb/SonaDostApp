import React from 'react';
import {Image, ScrollView, View} from 'react-native';
import styles from './styles';
import {images} from '../../assets';
import {DMSansBold, DMSansMedium, DMSansSemiBold} from '../../components';

const PrivacyPolicyView = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.paddingView}
        showsVerticalScrollIndicator={false}>
        <Image style={styles.logo} source={images.sonaDost} />
        <DMSansBold
          style={styles.mainHeading}
          name="Sona Dost Privacy Policy"
        />
        <DMSansSemiBold
          style={styles.lastUpdate}
          name={'Last update: July 18, 2022'}
        />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'Sona Dost mobile app contains ready to use sales and shipments related information for FFC customers. This Application collects device UUID from its Users.'
          }
        />
        <DMSansBold style={styles.label} name={'Owner and Data Controller'} />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'FFC 156 The Mall Rawalpindi\nPakistan Email Contact: zahidjamal@gmail.com'
          }
        />
        <DMSansBold style={styles.label} name={'Type of Data Collected'} />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'This Application collects device UUID (Universally unique identifier) for grating access to relevant information of the user. UUID requested by this Application is mandatory and failure to provide this will make it impossible for this Application to provide desired information to its users. Users who want to know further information about UUID and why it is mandatory are welcome to contact the Owner on his email or they can contact there concerned Head of Sales District.\n \nThe Owner takes appropriate security measures to prevent unauthorized access, disclosure, modification, or unauthorized destruction of the Data.\n\nThe Data processing is carried out strictly related to the purpose indicated.\n\n This data is not share with any third party.The app does not contains ads.'
          }
        />

        <DMSansBold style={styles.label} name={'How UUID is used?'} />
        <DMSansMedium
          style={styles.lastUpdate}
          name="UUID of the user device is collected to allow the Owner to grant access to app users on their relevant data. This app only provides read only provides read only access on information to its users."
        />
        <DMSansBold style={styles.label} name={'Retention Time'} />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'UUID of the user shall be processed and stored for as long as required for the purpose for which this data has been collected for. UUID is store once the user contacts with owner or his concerned Head of sales District and share his device UUID with his consent to access the information using this app.'
          }
        />
        <DMSansBold
          style={styles.label}
          name={'How to Remove UUID from Owner Record?'}
        />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'If the user want to remove his UUID, he can contact the owner on given email by directly calling his Head of Sales District for this purpose.'
          }
        />
        <DMSansBold style={styles.label} name={'Contact Us'} />
        <DMSansMedium
          style={styles.lastUpdate}
          name={
            'If app user have any question about this Privacy Policy, they can contact us:\n\nBy Calling Directly to Head of Sales District By Email: zahidjamal@gmail.com'
          }
        />
      </ScrollView>
    </View>
  );
};
export default PrivacyPolicyView;
