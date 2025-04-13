import React from 'react';
import ContactOfficerView from '../../views/ContactOfficerView';
import useContactOfficerViewModel from '../../viewmodels/useContactOfficerViewModel';

const ContactOfficers = () => {
  const {states, functions} = useContactOfficerViewModel();
  const {data, loading} = states;
  const {onPressItem} = functions;
  return (
    <ContactOfficerView
      loading={loading}
      onPressItem={onPressItem}
      data={data}
    />
  );
};
export default ContactOfficers;
