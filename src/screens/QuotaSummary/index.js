import React from 'react';
import QuotaSummaryView from '../../views/QuotaSummaryView';
import useQuotaSummaryViewModel from '../../viewmodels/useQuotaSummaryViewModel';

const QuotaSummary = ({route}) => {
  const {states, functions} = useQuotaSummaryViewModel({route});
  const {data, loading, selectedBar, filterData, search} = states;
  const {onPressView, setSearch} = functions;

  return (
    <QuotaSummaryView
      selectedProduct={selectedBar}
      data={data}
      loading={loading}
      search={search}
      filterData={filterData}
      setSearch={setSearch}
      onPressView={onPressView}
    />
  );
};

export default QuotaSummary;
