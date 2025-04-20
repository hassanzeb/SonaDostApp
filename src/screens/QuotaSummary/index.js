import React from 'react';
import QuotaSummaryView from '../../views/QuotaSummaryView';
import useQuotaSummaryViewModel from '../../viewmodels/useQuotaSummaryViewModel';

const QuotaSummary = () => {
  const {states, functions} = useQuotaSummaryViewModel();
  const {data, loading} = states;
  const {onPressView} = functions;

  return (
    <QuotaSummaryView data={data} loading={loading} onPressView={onPressView} />
  );
};

export default QuotaSummary;
