import React from 'react';
import SalesAnalysisView from '../../views/SalesAnalysisView';
import useSalesAnalysisViewModel from '../../viewmodels/useSalesAnalysisViewModel';

const SalesAnalysis = () => {
  const {states, functions} = useSalesAnalysisViewModel();
  const {loading, data, products, selectedProducts, dates, callSent} = states;
  const {
    onSelectProduct,
    onPressRemove,
    onSelectDate,
    fetchReport,
    onPressFileDownload,
  } = functions;
  return (
    <SalesAnalysisView
      onSelectProduct={onSelectProduct}
      onPressRemove={onPressRemove}
      onSelectDate={onSelectDate}
      fetchReport={fetchReport}
      onPressFileDownload={onPressFileDownload}
      selectedProducts={selectedProducts}
      products={products}
      data={data}
      loading={loading}
      dates={dates}
      callSent={callSent}
    />
  );
};
export default SalesAnalysis;
