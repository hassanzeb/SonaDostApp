import React from 'react';
import HelpDeskView from '../../views/HelpDeskView';
import useHelpDeskViewModel from '../../viewmodels/useHelpDeskViewModel';

const HelpDesk = ({navigation}) => {
  const {states, functions} = useHelpDeskViewModel({navigation});
  const {data} = states;
  const {onPressHelpIcon} = functions;
  return <HelpDeskView onPressHelpIcon={onPressHelpIcon} data={data} />;
};

export default HelpDesk;
