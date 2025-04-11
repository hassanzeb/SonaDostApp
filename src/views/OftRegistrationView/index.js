import {View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import styles from './style';
import {DMSansBold, DMSansMedium, NotoNastaliqMedium} from '../../components';
import {icons} from '../../assets';

const OftRegistrationView = ({data, onPressMenu}) => {
  return (
    <View style={styles.container}>
      <View style={styles.noteView}>
        <DMSansMedium
          style={styles.fundTransferText}
          name="Online Fund Transfer (OFT) Bank Registration."
        />
      </View>

      <View style={styles.subContainer}>
        <View style={styles.row}>
          {data?.map((item, index) => (
            <TouchableOpacity
              onPress={() => onPressMenu(item?.to)}
              activeOpacity={0.8}
              key={index}
              style={styles.cardView}>
              <Image style={styles.logoImage} source={item?.icon} />

              <DMSansBold style={styles.cardText} name="Tap to view details" />
              <NotoNastaliqMedium
                style={styles.urduText}
                name="تفصیلات دیکھنے کے لیے کلک کریں۔"
              />
              <Image style={styles.arrowImage} source={icons.arrowNext} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

export default OftRegistrationView;
