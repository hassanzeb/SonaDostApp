import React from 'react';
import {View} from 'react-native';
import {Button, UrduTextContainer} from '../../components';
import styles from './styles';

const FfcZincView = ({goBack}) => {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <UrduTextContainer
          urduText={
            'سونا ہو رہا ایک نائٹروجنی کھا رہے جس میں نائٹروجن کی مقدار کسی بھی دوسری کھاد سے زیادہ یعنی ۴۹ فیصد ہے۔ نائٹروجن پودوں کیلئے ایک اہم \nغذاری عنصر ہے۔ نائٹروجن پودے میں سبز مادہ (کلوروفل) بنانے میں اہم کردار ادا کرتی ہے جو ضیائی تالیف کیلئے انتہائی اہم ہے۔ زراعت میں یوریا کا استعمال ناگزیر ہے اور اس کے بغیر فصلوں کی کاشت ناممکن ہے۔ یوریا کھاد کا استعمال فصلوں اور بیانات کی نشونما بڑھانے کیلئے اقساط میں کیا جاتا ہے تاکہ مختلف مراحل پر فصل کو در کار نائٹروجن کی ضرورت کو پورا کیا جاسکے۔ آبپاش علاقوں میں اس کے استعمال کے دوران نائٹروجن کے ضیاع کو روکنے کیلئے کھڑی فصل میں چھند کے بعد فوراً پانی لگا دیا جاتا ہے۔ یوریا کو پانی لگانے کے بعد تر وتر حالت میں اور پانی میں حل کر کے بذریعہ آبیاتی بھی استعمال کیا جاسکتا'
          }
        />
        <Button
          onPress={goBack}
          containerStyle={styles.button}
          buttonName={'Go back'}
        />
      </View>
    </View>
  );
};
export default FfcZincView;
