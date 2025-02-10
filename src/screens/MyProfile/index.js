import React from 'react';
import MyProfileView from '../../views/MyProfileView';
import useProfileViewModel from '../../viewmodels/useProfileViewModel';

const MyProfile = () => {
  const {states} = useProfileViewModel();
  const {data} = states;
  return <MyProfileView data={data} />;
};
export default MyProfile;
