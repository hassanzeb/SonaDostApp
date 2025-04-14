import React from 'react';
import ProductWiseQoutaView from '../../views/ProductWiseQoutaView';
import useProductWiseQoutaViewModel from '../../viewmodels/useProductWiseQoutaViewModal';

const ProductWiseQouta = ({route, navigation}) => {
  const {states, functions} = useProductWiseQoutaViewModel({route, navigation});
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
