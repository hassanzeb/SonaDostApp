import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {DMSansSemiBold, NoData} from '../../../components';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../../../theme/colors';
import {vh, vw} from '../../../theme/dimenstion';

const ButtonMapping = ({
  optionDetails,
  state,
  showIcon = true,
  handleSelection,
}) => {
  return (
    <View style={styles.container}>
      {optionDetails?.length > 0 ? (
        optionDetails?.map((item, index) => (
          <View key={index} style={styles.shadowContainer}>
            <LinearGradient
              style={styles.subcontainer}
              colors={
                state?.value === item?.value
                  ? COLORS.orangeGradient
                  : [COLORS.white, COLORS.white]
              }>
              <TouchableOpacity
                onPress={() => handleSelection(item)}
                style={styles.button}>
                {showIcon && (
                  <Image
                    style={[
                      styles.image,
                      {
                        tintColor:
                          state?.value !== item?.value
                            ? COLORS.orange
                            : COLORS.white,
                      },
                    ]}
                    source={item?.icon}
                  />
                )}
                <DMSansSemiBold
                  style={[
                    styles.text,
                    state?.value === item?.value && {
                      color: COLORS.white,
                    },
                  ]}
                  name={item?.label}
                />
              </TouchableOpacity>
            </LinearGradient>
          </View>
        ))
      ) : (
        <NoData />
      )}
    </View>
  );
};

export default ButtonMapping;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: vh * 2,
    rowGap: vh * 2,
  },
  shadowContainer: {
    width: '45%',
    borderRadius: vw * 2,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 2,
    backgroundColor: COLORS.white, // Helps iOS render shadow properly
  },
  subcontainer: {
    borderRadius: vw * 2,
    overflow: 'hidden', // Ensures gradient stays within rounded corners
  },
  button: {
    paddingVertical: vh * 2,
    alignItems: 'center',
    gap: vh * 1,
  },
  header: {
    textAlign: 'left',
    fontSize: vw * 4.5,
    marginBottom: vh * 1.5,
  },
  image: {
    tintColor: COLORS.black,
    width: vw * 10,
    height: vw * 10,
    resizeMode: 'contain',
  },
  text: {
    fontSize: vw * 3.5,
  },
});
