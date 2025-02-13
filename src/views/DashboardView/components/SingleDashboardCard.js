import React from 'react'
import { View } from 'react-native'
import { DMSansBold, DMSansRegular, DMSansSemiBold } from '../../../components'
import styles from '../styles'
import LinearGradient from 'react-native-linear-gradient'
import { COLORS } from '../../../theme/colors'

const SingleDashboardCard = ({ count, label, description, showUnit }) => {
  return (
    <LinearGradient
      colors={[COLORS.white, COLORS.gradientTop]}
      style={styles.accordion}>
        <View style={styles.countContainer}>
          <DMSansBold style={styles.count} name={count} />
          {showUnit && <DMSansBold style={styles.unit} name="MT" />}
        </View>
      <DMSansSemiBold style={styles.label} name={label} />
      {description && <DMSansRegular style={styles.description} name={description} />}
    </LinearGradient>
  )
}

export default SingleDashboardCard