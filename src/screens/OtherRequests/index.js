import React from 'react';
import OtherRequestsView from '../../views/OtherRequestsView';
import useOtherRequestViewModel from '../../viewmodels/useOtherRequestViewModel';

const OtherRequests = ({navigation}) => {
  const {functions} = useOtherRequestViewModel({navigation});
  const {onPressTile} = functions;
  return <OtherRequestsView onPressTile={onPressTile} />;
};
export default OtherRequests;
