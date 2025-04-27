import React from 'react';
import PdfView from '../../views/PdfView';

const Pdf = ({route}) => {
  const {data} = route?.params || {};
  return <PdfView data={data} />;
};
export default Pdf;
