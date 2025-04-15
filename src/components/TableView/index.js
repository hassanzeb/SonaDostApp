import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {icons} from '../../assets';
import {COLORS} from '../../theme/colors';
import {vh, vw} from '../../theme/dimenstion';
import DMSansSemiBold from '../DMSansSemiBold';
import DMSansRegular from '../DMSansRegular';
import Loading from '../Loading';
import NoData from '../NoData';

const TableView = ({
  headers,
  data,
  onPressDetails,
  ListFooterComponent,
  loading,
  edit = false,
  headerComponent,
  eye = true,
}) => {
  const flatListHeader = () => (
    <>
      {headerComponent && headerComponent()}
      <View style={styles.headerContainer}>
        {headers?.map((header, index) => (
          <View key={index} style={styles.headerCell}>
            <DMSansSemiBold style={styles.headerText} name={header?.name} />
          </View>
        ))}
      </View>
    </>
  );
  const renderItem = ({item, index}) => {
    return (
      <View key={item?.ROWID} style={styles.rowContainer}>
        {headers?.map((header, headerIndex) => {
          return header?.key === 'detail' ? (
            <React.Fragment key={headerIndex}>
              <TouchableOpacity
                disabled={eye}
                onPress={() => {
                  if (onPressDetails) {
                    onPressDetails(index);
                  }
                }}
                style={styles.iconContainer}>
                {eye && <Image source={icons.eyeIcon} style={styles.icon} />}
              </TouchableOpacity>
              {edit && (
                <TouchableOpacity>
                  <Image source={icons.edit} style={styles.editIcon} />
                </TouchableOpacity>
              )}
            </React.Fragment>
          ) : (
            <View
              key={headerIndex}
              style={[styles.rowCell, {width: `${100 / headers?.length}%`}]}>
              <DMSansRegular style={styles.rowText} name={item[header.key]} />
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.tableContainer}>
      <FlatList
        data={data}
        keyExtractor={(item, index) => index}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.paddingBottom}
        ListHeaderComponent={flatListHeader}
        ListEmptyComponent={!loading && NoData}
        ListFooterComponent={
          ListFooterComponent ? ListFooterComponent : loading && Loading
        }
      />
    </View>
  );
};

export default TableView;

const styles = StyleSheet.create({
  tableContainer: {
    borderRadius: vw * 2,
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
    alignItems: 'center',
  },
  icon: {
    width: vh * 2.7,
    height: vh * 3,
    objectFit: 'contain',
  },
  editIcon: {
    width: vh * 2,
    height: vh * 2,
    objectFit: 'contain',
    marginRight: vh * 2,
  },
  headerText: {
    fontSize: vw * 3.4,
  },
  rowContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: vw * 2,
    marginVertical: vh * 0.4,
    alignItems: 'center',
  },
  rowCell: {
    textAlign: 'left',
    paddingVertical: vh * 1.5,
  },
  rowText: {
    fontSize: vw * 3.8,
  },
  iconContainer: {
    flex: 1,
    alignItems: 'center',
  },
  paddingBottom: {
    paddingBottom: vh * 10,
  },
});
