import React from 'react';
import DealerAccountStatementView from '../../views/DealerAccountStatementView';
import useDealerAcccountStatementViewModel from '../../viewmodels/useDealerAcccountStatementViewModel';

const DealerAccountStatement = () => {
  const {states, functions} = useDealerAcccountStatementViewModel();
  const {dates} = states;
  const {onSelectDate} = functions;
  return (
    <DealerAccountStatementView dates={dates} onSelectDate={onSelectDate} />
  );
};
export default DealerAccountStatement;
