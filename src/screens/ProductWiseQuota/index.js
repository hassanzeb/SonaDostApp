import React from 'react';
import ProductWiseQoutaView from '../../views/ProductWiseQoutaView';
import useProductWiseQoutaViewModel from '../../viewmodels/useProductWiseQoutaViewModal';

const ProductWiseQouta = () => {
  const {states, functions} = useProductWiseQoutaViewModel();
  const {data, headers, qoutaType} = states;
  const {handlePress} = functions;
  return (
    <ProductWiseQoutaView
      handlePress={handlePress}
      qoutaType={qoutaType}
      headers={headers}
      data={data}
    />
  );
};

export default ProductWiseQouta;
