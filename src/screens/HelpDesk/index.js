import React from 'react';
import HelpDeskView from '../../views/HelpDeskView';
import useHelpDeskViewModel from '../../viewmodels/useHelpDeskViewModel';

const HelpDesk = () => {
  const {states, functions} = useHelpDeskViewModel();
  const {HelpData, expandedDiv} = states;
  const {toggleAccordion} = functions;
  return (
    <HelpDeskView
      HelpData={HelpData}
      expandedDiv={expandedDiv}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default HelpDesk;
