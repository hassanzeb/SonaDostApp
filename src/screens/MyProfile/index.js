import React from 'react';
import MyProfileView from '../../views/MyProfileView';
import useProfileViewModel from '../../viewmodels/useProfileViewModel';
const MyProfile = () => {
  const {states, functions} = useProfileViewModel();
  const {data, loading} = states;
  const {onPressCall} = functions;
  return (
    <MyProfileView onPressCall={onPressCall} data={data} loading={loading} />
  );
};
export default MyProfile;
