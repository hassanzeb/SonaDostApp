import React from 'react';
import OFTRegMCBView from '../../views/OFTRegMCBView';
import useOftLinkViewModel from '../../viewmodels/useOftLinkViewModel';
const OFTRegMCB = () => {
  const {functions} = useOftLinkViewModel();
  const {onPressMcbAndroid, onPressMcbIos} = functions;
  return (
    <OFTRegMCBView
      onPressMcbIos={onPressMcbIos}
      onPressMcbAndroid={onPressMcbAndroid}
    />
  );
};

export default OFTRegMCB;
