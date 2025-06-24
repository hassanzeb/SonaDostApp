import React from 'react';
import DealerAccountStatementView from '../../views/DealerAccountStatementView';
import useDealerAcccountStatementViewModel from '../../viewmodels/useDealerAcccountStatementViewModel';

const DealerAccountStatement = () => {
  const {states, functions} = useDealerAcccountStatementViewModel();
  const {dates, years, selectedYear, loading, file} = states;
  const {
    onSelectDate,
    onSelectYear,
    onPressDowload,
    onPressView,
    fetchStatement,
  } = functions;
  return (
    <DealerAccountStatementView
      years={years}
      dates={dates}
      file={file}
      selectedYear={selectedYear}
      loading={loading}
      onSelectYear={onSelectYear}
      onSelectDate={onSelectDate}
      onPressDowload={onPressDowload}
      onPressView={onPressView}
      fetchStatement={fetchStatement}
    />
  );
};
export default DealerAccountStatement;
