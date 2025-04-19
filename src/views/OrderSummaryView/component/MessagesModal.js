import React from 'react';
import {StyleSheet, View, Image, TouchableOpacity, Modal} from 'react-native';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';
import {DMSansBold, DMSansSemiBold} from '../../../components';
import {icons} from '../../../assets';

const MessagesModal = ({onClose, show, list = []}) => {
  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      visible={show}
      transparent
      statusBarTranslucent>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <View style={[styles.row, styles.spaceBetween]}>
            <DMSansBold style={styles.messages} name={'Messages'} />
            <TouchableOpacity onPress={onClose} style={styles.closeContainer}>
              <Image style={styles.closeIcon} source={icons.close} />
            </TouchableOpacity>
          </View>
          {list?.map((msg, index) => (
            <View
              key={index}
              style={[
                styles.messageContainer,
                {
                  backgroundColor:
                    msg?.Type == 'E'
                      ? COLORS.rejected + '22'
                      : msg?.Type == 'W'
                      ? COLORS.yellow + '22'
                      : COLORS.green + '22',
                },
              ]}>
              <View style={styles.row}>
                <View
                  style={[
                    styles.circleView,
                    {
                      backgroundColor:
                        msg?.Type == 'E'
                          ? COLORS.rejected
                          : msg?.Type == 'W'
                          ? COLORS.yellow
                          : COLORS.green,
                    },
                  ]}>
                  <Image
                    style={[
                      styles.iconStyle,
                      {
                        tintColor:
                          msg?.Type == 'E'
                            ? COLORS.white
                            : msg?.Type == 'W'
                            ? COLORS.black
                            : COLORS.white,
                      },
                    ]}
                    source={
                      msg?.Type == 'E'
                        ? icons.error
                        : msg?.Type == 'W'
                        ? icons.warning
                        : icons.stepperTick
                    }
                  />
                </View>
                <DMSansSemiBold style={styles.msg} name={msg?.Msg} />
              </View>
            </View>
          ))}
        </View>
      </View>
    </Modal>
  );
};

export default MessagesModal;

const styles = StyleSheet.create({
  container: {
    height: vh * 100,
    width: vw * 100,
    backgroundColor: COLORS.black + '88',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subContainer: {
    width: '90%',
    paddingVertical: vh * 3,
    borderRadius: vw * 3,
    paddingHorizontal: vw * 3,
    backgroundColor: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messages: {
    textAlign: 'left',
    fontSize: vw * 5,
  },
  msg: {
    textAlign: 'left',
    width: '85%',
    fontSize: vw * 3.5,
    marginLeft: vw * 2,
  },
  messageContainer: {
    marginTop: vh,
    borderRadius: vw * 2,
    paddingVertical: vh,
    paddingHorizontal: vw * 3,
  },
  circleView: {
    height: vw * 7,
    width: vw * 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (vw * 7) / 2,
  },
  iconStyle: {
    tintColor: COLORS.white,
    height: '50%',
    width: '50%',
    resizeMode: 'contain',
  },
  closeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: vw * 10,
    height: vh * 3,
  },
  closeIcon: {
    tintColor: COLORS.black,
    width: '65%',
    height: '65%',
    resizeMode: 'contain',
  },
  spaceBetween: {
    width: '100%',
    justifyContent: 'space-between',
  },
});
