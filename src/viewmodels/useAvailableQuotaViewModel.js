/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useState} from 'react';
import {COLORS} from '../theme/colors';
import {useFocusEffect} from '@react-navigation/native';

const useAvailableQuotaViewModel = ({route}) => {
  const {data: _data, product} = route?.params || {};
  const [pieData, setPieData] = useState([]);
  useFocusEffect(
    useCallback(() => {
      setPieData([
        {
          value: parseFloat(_data?.Available) || 0,
          text:
            parseFloat(_data?.Available) > 0
              ? parseFloat(_data?.Available) + 'MT'
              : 'N/A',
          color: COLORS.barBalanced,
        },
        {
          value: parseFloat(_data?.Consumed) || 0,
          text:
            parseFloat(_data?.Consumed) > 0
              ? parseFloat(_data?.Consumed) + 'MT'
              : 'N/A',
          color: COLORS.barConsumed,
        },
      ]);
    }, [_data]),
  );

  return {
    states: {
      pieData,
      data: _data,
      product,
    },
  };
};

export default useAvailableQuotaViewModel;
