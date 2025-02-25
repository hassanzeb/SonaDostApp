import {icons} from '../assets';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';

const useProfileViewModel = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProfileData = async () => {
    let apiData = {
      'sap-client': '500',
      $filter: `CUSTCODE eq '1007983'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      let res = await get(endpoints.profile.getProfile, apiData);
      if (res?.d) {
        setProfileData(res?.d?.results[0]);
      }
    } catch (e) {
      console.log('EEe', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getProfileData();
    }, []),
  );
  const data = [
    {icon: icons.dealerName, label: 'Dealer Name', value: profileData?.NAME},
    {
      icon: icons.dealerCode,
      label: 'Dealer Code',
      value: profileData?.CUSTCODE,
    },
    {
      icon: icons.setUpDate,
      label: 'Set Up Date',
      value: profileData?.SETUPDAT
        ? moment(profileData?.SETUPDAT, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {
      icon: icons.proprietor,
      label: 'Proprietor',
      value: profileData?.PROPRIETOR,
    },
    {
      icon: icons.call,
      label: 'Dealer Contact Number',
      value: profileData?.MOBILE,
    },
    {icon: icons.call, label: 'Contact Person', value: profileData?.CONTNAME},

    {
      icon: icons.call,
      label: 'Contact Person Cell Number',
      value: profileData?.CONTCELL,
    },
    {icon: icons.call, label: 'CNIC Number', value: profileData?.CNIC},
    {
      icon: icons.incomeTax,
      label: 'Income Tax Filer Status',
      value: profileData?.FILER,
    },
    {
      icon: icons.ntnInfo,
      label: 'NTN Info',
      value: profileData?.NTN ? profileData?.NTN : 'n/a',
    },
    {
      icon: icons.gstRegistrationsStatus,
      label: 'GST Registrations Status',
      value: profileData?.GSTDESC,
    },
    {
      icon: icons.strnInfo,
      label: 'STRN Info',
      value: profileData?.STRN ? profileData?.STRN : 'n/a',
    },
    {
      icon: icons.salesPoint,
      label: 'Sale Point',
      value: profileData?.SALEPOINT,
    },
    {
      icon: icons.salesDistrict,
      label: 'Sales District',
      value: profileData?.DIST,
    },
    {
      icon: icons.location,
      label: 'Region',
      value: profileData?.REGION,
    },
    {
      icon: icons.zone,
      label: 'Zone',
      value: profileData?.ZONE,
    },
  ];

  return {
    states: {
      data,
      loading,
    },
  };
};
export default useProfileViewModel;
