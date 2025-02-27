import { StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { vh, vw } from "../../theme/dimenstion";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBackground,
    paddingTop: '4%',
  },
  search: {
    height: vh * 6.5,
    alignSelf: 'center',
  },
  searchContainer:{
    paddingHorizontal: vh,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: vh,
  },
  button: {
    paddingVertical: vh,
    paddingHorizontal: vw * 4,
    borderRadius: vw * 2,
    backgroundColor: COLORS.white,
  },
  activeButton: {
    backgroundColor: COLORS.view,
  },
  buttonText: {
    fontSize: vw * 4,
  },
  activeText: {
    fontSize: vw * 4,
    color: COLORS.white,
  },
});


export default styles;