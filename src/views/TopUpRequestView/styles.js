import { StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { vh } from "../../theme/dimenstion";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingTop: '4%',
  },
  title:{
    fontSize: vh * 2,
    textAlign: 'left',
    padding: '2.5%',
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  searchContainer:{
    paddingHorizontal: vh,
  },
});


export default styles;