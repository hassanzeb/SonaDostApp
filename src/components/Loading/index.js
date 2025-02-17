import React from 'react';
import {ActivityIndicator} from 'react-native';

const Loading = ({size = 'large'}) => {
  return <ActivityIndicator size={size} />;
};
export default Loading;
