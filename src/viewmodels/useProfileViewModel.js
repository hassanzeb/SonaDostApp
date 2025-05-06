import {icons} from '../assets';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useState} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';

const useProfileViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const salesZone = salesZone => {
    if (salesZone === '10000') {
      return '10000 - North';
    }
    if (salesZone === '20000') {
      return '20000 - Center';
    }
    if (salesZone === '30000') {
      return '30000 - South';
    } else {
      return '';
    }
  };
  const salesRegion = regionCode => {
    if (regionCode === '1100') {
      return regionCode + ' - ' + 'Lahore';
    }
    if (regionCode === '1200') {
      return regionCode + ' - ' + 'Faisalabad';
    }
    if (regionCode === '1300') {
      return regionCode + ' - ' + 'Sahiwal';
    }
    if (regionCode === '1600') {
      return regionCode + ' - ' + 'Sargodha';
    }
    if (regionCode === '2100') {
      return regionCode + ' - ' + 'Peshawar';
    }
    if (regionCode === '1400') {
      return regionCode + ' - ' + 'Multan';
    }
    if (regionCode === '1500') {
      return regionCode + ' - ' + 'Bahawalpur';
    }
    if (regionCode === '1700') {
      return regionCode + ' - ' + 'Vehari';
    }
    if (regionCode === '1800') {
      return regionCode + ' - ' + 'D.G. Khan';
    }
    if (regionCode === '1900') {
      return regionCode + ' - ' + 'R.Y. Khan';
    }
    if (regionCode === '3100') {
      return regionCode + ' - ' + 'Hyderabad';
    }
    if (regionCode === '3200') {
      return regionCode + ' - ' + 'Sukkur';
    }
    if (regionCode === '3300') {
      return regionCode + ' - ' + 'Nawabshah';
    } else {
      return regionCode;
    }
  };
  const salesDist = distCode => {
    if (distCode === 'LHR') {
      return 'Lahore';
    }
    if (distCode === 'GUJ') {
      return 'Gujranwala';
    }
    if (distCode === 'SHP') {
      return 'Sheikhupura';
    }
    if (distCode === 'HAF') {
      return 'Hafizabad';
    }
    if (distCode === 'KAS') {
      return 'Kasur';
    }
    if (distCode === 'SKT') {
      return 'Sialkot';
    }
    if (distCode === 'FSL') {
      return 'Faisalabad';
    }
    if (distCode === 'JHG') {
      return 'Jhang';
    }
    if (distCode === 'TTS') {
      return 'Toba Tek Singh';
    }
    if (distCode === 'JRW') {
      return 'Jaranwala';
    }
    if (distCode === 'CHT') {
      return 'Chiniot';
    }
    if (distCode === 'SHW') {
      return 'Sahiwal';
    }
    if (distCode === 'PKP') {
      return 'Pakpattan';
    }
    if (distCode === 'OKR') {
      return 'Okara';
    }
    if (distCode === 'CHW') {
      return 'Chichawatni';
    }
    if (distCode === 'SRG') {
      return 'Sargodha';
    }
    if (distCode === 'MIW') {
      return 'Mianwali';
    }
    if (distCode === 'MBD') {
      return 'Mandi Bahaudddin';
    }
    if (distCode === 'RWP') {
      return 'Rawalpindi';
    }
    if (distCode === 'BHK') {
      return 'Bhakkar';
    }
    if (distCode === 'PSW') {
      return 'Peshawar';
    }
    if (distCode === 'ABT') {
      return 'Abbotabad';
    }
    if (distCode === 'MRD') {
      return 'Mardan';
    }
    if (distCode === 'DIK') {
      return 'D.I.Khan';
    }
    if (distCode === 'MNG') {
      return 'Mingora';
    }
    if (distCode === 'MUL') {
      return 'Multan';
    }
    if (distCode === 'MZG') {
      return 'Muzafargarh';
    }
    if (distCode === 'LDR') {
      return 'Lodhran';
    }
    if (distCode === 'SHJ') {
      return 'Shujabad';
    }
    if (distCode === 'BWP') {
      return 'Bahawalpur';
    }
    if (distCode === 'HSP') {
      return 'Hasilpur';
    }
    if (distCode === 'BWN') {
      return 'Bahawalnagar';
    }
    if (distCode === 'HRN') {
      return 'Haroonabad';
    }
    if (distCode === 'VHR') {
      return 'Vehari';
    }
    if (distCode === 'MCN') {
      return 'Mian Channu';
    }
    if (distCode === 'MLS') {
      return 'Mailsi';
    }
    if (distCode === 'KWL') {
      return 'Khanewal';
    }
    if (distCode === 'DGK') {
      return 'D. G. Khan';
    }
    if (distCode === 'RJN') {
      return 'Rajanpur';
    }
    if (distCode === 'LYH') {
      return 'Layyah';
    }
    if (distCode === 'KAD') {
      return 'Kot Addu';
    }
    if (distCode === 'RYK') {
      return 'R.Y. Khan';
    }
    if (distCode === 'SDQ') {
      return 'Sadiqabad';
    }
    if (distCode === 'KNP') {
      return 'Khanpur';
    }
    if (distCode === 'APE') {
      return 'A.P.East';
    }
    if (distCode === 'HY1') {
      return 'Hyderabad I';
    }
    if (distCode === 'HY2') {
      return 'Hyderabad II';
    }
    if (distCode === 'KHI') {
      return 'Karachi';
    }
    if (distCode === 'MPK') {
      return 'Mirpur Khas';
    }
    if (distCode === 'BDN') {
      return 'Badin';
    }
    if (distCode === 'DGR') {
      return 'Digri';
    }
    if (distCode === 'SKR') {
      return 'Sukkur';
    }
    if (distCode === 'LKN') {
      return 'Larkana';
    }
    if (distCode === 'KHP') {
      return 'Khairpur';
    }
    if (distCode === 'JCB') {
      return 'Jacobabad';
    }
    if (distCode === 'DRK') {
      return 'Dharki';
    }
    if (distCode === 'QTA') {
      return 'Quetta';
    }
    if (distCode === 'DAY') {
      return 'Dera Allah Yar';
    }
    if (distCode === 'NWS') {
      return 'Nawabshah';
    }
    if (distCode === 'SGR') {
      return 'Sanghar';
    }
    if (distCode === 'NSF') {
      return 'Naushahro Feroze';
    }
    if (distCode === 'SDP') {
      return 'Shahdadpur';
    }
    if (distCode === 'DDU') {
      return 'Dadu';
    } else {
      return distCode;
    }
  };

  const getProfileData = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUSTCODE eq '${user?.CUSTCODE}'`,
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
    {
      icon: icons.dealerName,
      label: 'Dealer Name',
      value: profileData?.NAME ? profileData?.NAME : '--',
    },
    {
      icon: icons.dealerCode,
      label: 'Dealer Code',
      value: profileData?.CUSTCODE ? profileData?.CUSTCODE : '--',
    },
    {
      icon: icons.email,
      label: 'Dealer Email',
      value: user?.Email ? user?.Email : '--',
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
      value: profileData?.PROPRIETOR ? profileData?.PROPRIETOR : '--',
    },
    {
      icon: icons.call,
      label: 'Dealer Contact Number',
      value: profileData?.MOBILE ? profileData?.MOBILE : '--',
    },
    {
      icon: icons.call,
      label: 'Contact Person',
      value: profileData?.CONTNAME ? profileData?.CONTNAME : '--',
    },

    {
      icon: icons.call,
      label: 'Contact Person Cell Number',
      value: profileData?.CONTCELL ? profileData?.CONTCELL : '--',
    },
    {
      icon: icons.call,
      label: 'CNIC Number',
      value: profileData?.CNIC ? profileData?.CNIC : '--',
    },
    {
      icon: icons.incomeTax,
      label: 'Income Tax Filer Status',
      value: profileData?.FILER == '01' ? 'FILER' : 'NON FILER',
    },
    {
      icon: icons.ntnInfo,
      label: 'NTN Info',
      value: profileData?.NTN ? profileData?.NTN : 'n/a',
    },
    {
      icon: icons.gstRegistrationsStatus,
      label: 'GST Registrations Status',
      value: profileData?.GSTDESC ? profileData?.GSTDESC : '--',
    },
    {
      icon: icons.strnInfo,
      label: 'STRN Info',
      value: profileData?.STRN ? profileData?.STRN : 'n/a',
    },
    {
      icon: icons.salesPoint,
      label: 'Sale Point',
      value: `${profileData?.SALEPOINT} - ${profileData?.SPDESC}`,
    },
    {
      icon: icons.location,
      label: 'Address',
      value: profileData?.ADDR ? profileData?.ADDR : '--',
    },
    {
      icon: icons.salesDistrict,
      label: 'Sales District',
      value: profileData?.DIST
        ? profileData?.DIST + '-' + salesDist(profileData?.DIST)
        : '--',
    },
    {
      icon: icons.location,
      label: 'Region',
      value: profileData?.REGION ? salesRegion(profileData?.REGION) : '--',
    },
    {
      icon: icons.zone,
      label: 'Zone',
      value: profileData?.ZONE ? salesZone(profileData?.ZONE) : '--',
    },
  ];

  const onPressCall = () => navigation.navigate('ContactOfficers');

  return {
    states: {
      data,
      loading,
    },
    functions: {
      onPressCall,
    },
  };
};
export default useProfileViewModel;
