import {icons} from '../assets';

const useProfileViewModel = () => {
  const data = [
    {icon: icons.dealerName, label: 'Dealer Name', value: 'Tariq Enterprises'},
    {icon: icons.dealerCode, label: 'Dealer Code', value: '1007983'},
    {icon: icons.setUpDate, label: 'Set Up Date', value: '11-03-2024'},
    {
      icon: icons.proprietor,
      label: 'Proprietor',
      value: 'Muhammad Hussam Hashim',
    },
    {
      icon: icons.call,
      label: 'Dealer Contact Number',
      value: '03204604782',
    },
    {icon: icons.call, label: 'Contact Person', value: 'Afzaal Ahmed'},

    {
      icon: icons.call,
      label: 'Contact Person Cell Number',
      value: 'Tariq Enterprises',
    },
    {icon: icons.call, label: 'CNIC Number', value: '3460351093491'},
    {
      icon: icons.incomeTax,
      label: 'Income Tax Filer Status',
      value: 'Filer',
    },
    {icon: icons.ntnInfo, label: 'NTN Info', value: 'N/A'},
    {
      icon: icons.gstRegistrationsStatus,
      label: 'GST Registrations Status',
      value: 'ST Reg - Active',
    },
    {
      icon: icons.strnInfo,
      label: 'STRN Info',
      value: 'N/A',
    },
    {
      icon: icons.salesPoint,
      label: 'Sale Point',
      value: '6001701 - Khuddian Khas',
    },
    {
      icon: icons.salesDistrict,
      label: 'Sales District',
      value: 'Kas - Kasur',
    },
    {
      icon: icons.location,
      label: 'Region',
      value: '1100 - Lahore',
    },
    {
      icon: icons.zone,
      label: 'Zone',
      value: '10000 - North',
    },
  ];

  return {
    states: {
      data,
    },
  };
};
export default useProfileViewModel;
