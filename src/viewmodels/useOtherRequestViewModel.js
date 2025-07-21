const useOtherRequestViewModel = ({navigation}) => {
  const onPressTile = status => {
    navigation.navigate('OrderRequests', {status});
  };
  return {
    functions: {
      onPressTile,
    },
  };
};
export default useOtherRequestViewModel;
