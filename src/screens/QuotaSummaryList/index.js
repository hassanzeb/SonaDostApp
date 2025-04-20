import React from 'react';
import QuotaSummaryListView from '../../views/QuotaSummaryListView';
import useQuotaSummaryListViewModel from '../../viewmodels/useQuotaSummaryListViewModel';

const QuotaSummaryList = ({route}) => {
  const {states} = useQuotaSummaryListViewModel({route});
  const {quotaData, headers, isLoading} = states;
  return (
    <QuotaSummaryListView
      quotaData={quotaData}
      headers={headers}
      isLoading={isLoading}
    />
  );
};

export default QuotaSummaryList;
