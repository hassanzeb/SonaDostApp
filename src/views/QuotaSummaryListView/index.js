import React from 'react'
import {View} from 'react-native';
import styles from './styles';
import {
  TableView,
} from '../../components';

const QuotaSummaryListView = ({quotaData, headers}) => {
  return (
    <View style={styles.container}>      
      <TableView
        headers={headers}
        data={quotaData}
        edit
      />
    </View>  
  )
}

export default QuotaSummaryListView