import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import {icons} from '../../assets';
import { COLORS } from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import DMSansSemiBold from '../DMSansSemiBold';
import DMSansMedium from '../DMSansMedium';

const TableView = ({ headers, data }) => {
  return (
    <View style={styles.tableContainer}>
      <View style={styles.headerContainer}>
        {headers.map((header, index) => (
          <View key={index} style={styles.headerCell}>
            <DMSansSemiBold
                style={styles.headerText}
                name={header}
            />
         </View>
        ))}
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
            <View style={styles.rowContainer}>
            {Object.keys(item).map((key, index) => (
                key !== 'id' && (  
                key === 'detail' ? (
                    <TouchableOpacity key={index} style={styles.iconContainer}>
                    <Image source={icons.eyeIcon} style={styles.icon}/>
                    </TouchableOpacity>
                ) : (
                    <View key={index} style={styles.rowCell}>
                        <DMSansMedium
                            style={styles.rowText}
                            name={item[key]}
                        />
                    </View>
                )
                )
            ))}
            </View>
        )}
        />
    </View>
  );
};

export default TableView;

const styles = StyleSheet.create({
    tableContainer: {
      borderRadius: vw*2,
      overflow: 'hidden',
    },
    headerContainer: {
      flexDirection: 'row',
      backgroundColor: COLORS.tableHeader,
      height: vh * 8,
        borderRadius: vw * 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '2%',
    },
    headerCell: {
        flex: 1,
      },
    icon: {
      width: vh * 2.7,
      height: vh * 3,
      objectFit: 'contain',
    },
    headerText: {
      fontSize: vw*3.4,
    },
    rowContainer: {
      flexDirection: 'row',
      backgroundColor: COLORS.white,
      borderRadius: vw * 2,
      marginVertical: '1%',
      padding: '1.5%',
      alignItems: 'center',
    },
    rowCell: {
        flex: 1,
        alignItems: 'center', 
      },
      rowText: {
        fontSize: vw * 3.8,        
      },
    iconContainer: {
      flex: 1,
      alignItems: 'center',
    },
  });
  