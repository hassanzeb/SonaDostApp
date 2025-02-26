import React from 'react';
import styles from './styles';
import { DMSansBold, DMSansMedium } from '../../components';
import { View } from 'react-native';

const CashCreditRatioView = ({data}) => {
    return (
        <View style={styles.container}>
            <View style={styles.cardContainer}>
                {data?.map((item, index) => (
                    <View key={index} style={[styles.box, 
                        index === data.length - 1 ? styles.fullWidthBox : styles.smallBox
                    ]}>
                    <DMSansBold style={styles.count} name={item.value} />
                    <DMSansMedium style={styles.label} name={item.label} />
                    </View>
                ))}
            </View>
        </View>
    );
};
export default CashCreditRatioView;
