import React from 'react';
import ProductWiseQoutaView from '../../views/ProductWiseQoutaView';
import useProductWiseQoutaViewModel from '../../viewmodels/useProductWiseQoutaViewModal';

const ProductWiseQouta = ({route, navigation}) => {
  const {states, functions} = useProductWiseQoutaViewModel({route, navigation});
  const {data, headers, qoutaType, loading} = states;
  const {handlePress, calculateSum} = functions;
  return (
    <ProductWiseQoutaView
      handlePress={handlePress}
      qoutaType={qoutaType}
      headers={headers}
      data={data}
      loading={loading}
      calculateSum={calculateSum}
    />
  );
};

export default ProductWiseQouta;
