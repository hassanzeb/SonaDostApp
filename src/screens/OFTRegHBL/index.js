import React from 'react';
import OFTRegHBLView from '../../views/OFTRegHBLView';
import useOftLinkViewModel from '../../viewmodels/useOftLinkViewModel';

const OFTRegHBL = () => {
  const {functions} = useOftLinkViewModel();
  const {onPressHBLAndroid, onPressHBLIos} = functions;
  return (
    <OFTRegHBLView
      onPressHBLIos={onPressHBLIos}
      onPressHBLAndroid={onPressHBLAndroid}
    />
  );
};

export default OFTRegHBL;
