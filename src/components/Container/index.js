import React from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import NotoNastaliqRegular from '../NotoNastaliqRegular';
const Container = ({isPaddingOnMainContainer = true, children, note}) => {
  return (
    <View
      style={[
        styles.container,
        isPaddingOnMainContainer && {
          paddingHorizontal: vw * 4,
          paddingVertical: vh * 2,
        },
      ]}>
      {!isPaddingOnMainContainer ? (
        <View>
          <View style={styles.noteContainer}>
            <NotoNastaliqRegular name={note} />
          </View>
          {children}
        </View>
      ) : (
        {children}
      )}
    </View>
  );
};
export default Container;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
  },
  noteContainer: {
    paddingVertical: vh * 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
});
