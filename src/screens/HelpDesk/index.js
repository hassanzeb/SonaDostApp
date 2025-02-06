import React from 'react';
import HelpDeskView from '../../views/HelpDeskView';
import useHelpDeskViewModel from '../../viewmodels/useHelpDeskViewModel';

const HelpDesk = () => {
  const {states, functions} = useHelpDeskViewModel();
  const {HelpData} = states;
  const {toggleAccordion} = functions;
  return (
    <HelpDeskView
      HelpData={HelpData}
      toggleAccordion={toggleAccordion}
    />
  );
};

export default HelpDesk;
