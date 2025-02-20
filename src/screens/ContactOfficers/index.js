import React from 'react';
import ContactOfficerView from '../../views/ContactOfficerView';
import useContactOfficerViewModel from '../../viewmodels/useContactOfficerViewModel';

const ContactOfficers = () => {
  const {states, functions} = useContactOfficerViewModel();
  const {data} = states;
  const {onPressItem} = functions;
  return <ContactOfficerView onPressItem={onPressItem} data={data} />;
};
export default ContactOfficers;
