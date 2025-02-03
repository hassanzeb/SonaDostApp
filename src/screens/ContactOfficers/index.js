import React from 'react';
import ContactOfficerView from '../../views/ContactOfficerView';
import useContactOfficerViewModel from '../../viewmodels/useContactOfficerViewModel';

const ContactOfficers = () => {
  const {states} = useContactOfficerViewModel();
  const {data} = states;
  return <ContactOfficerView data={data} />;
};
export default ContactOfficers;
