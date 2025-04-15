import React from 'react';
import QuotaSummaryView from '../../views/QuotaSummaryView';
import useQuotaSummaryViewModel from '../../viewmodels/useQuotaSummaryViewModel';

const QuotaSummary = () => {
  const {states, functions} = useQuotaSummaryViewModel();
  const {data, apiData, loading} = states;
  const {onSelectDate, onPressView} = functions;

  return (
    <QuotaSummaryView
      data={data}
      loading={loading}
      apiData={apiData}
      onPressView={onPressView}
      onSelectDate={onSelectDate}
    />
  );
};

export default QuotaSummary;
