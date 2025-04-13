import React from 'react';
import QuotaSummaryView from '../../views/QuotaSummaryView';
import useQuotaSummaryViewModel from '../../viewmodels/useQuotaSummaryViewModel';

const QuotaSummary = () => {
  const {states, functions} = useQuotaSummaryViewModel();
  const {data, apiData} = states;
  const {onSelectDate} = functions;

  return (
    <QuotaSummaryView
      data={data}
      apiData={apiData}
      onSelectDate={onSelectDate}
    />
  );
};

export default QuotaSummary;
