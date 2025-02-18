import { useEffect, useState } from 'react';
import { get } from '../api';
import endpoints from '../api/endpoints';
import {icons} from '../assets';




const useProfileViewModel = () => {

  useEffect(() => {
    fetchProfileData();
  }, []);

  const [data, setData] = useState();


  const fetchProfileData = async ()=>{

    try{
      const res = await get (endpoints.profile.getProfile)
      if(res?.d){
       (res.d.results.map((values,index)=>{
          const  formattedData = [
            {icon: icons.dealerName, label: 'Dealer Name', value:values.NAME},
            {icon: icons.dealerCode, label: 'Dealer Code', value: values.CUSTCODE},
            {icon: icons.setUpDate, label: 'Set Up Date', value: values.SETUPDAT},
            {
              icon: icons.proprietor,
              label: 'Proprietor',
              value: values.PROPRIETOR,
            },
            {
              icon: icons.call,
              label: 'Dealer Contact Number',
              value: values.MOBILE,
            },
            {icon: icons.call, label: 'Contact Person', value: values.CONTNAME},
        
            {
              icon: icons.call,
              label: 'Contact Person Cell Number',
              value: values.CONTCELL,
            },
            {icon: icons.call, label: 'CNIC Number', value:values.CNIC},

            {
              icon: icons.incomeTax,
              label: 'Income Tax Filer Status',
              value: values.FILER,
            },

            {icon: icons.ntnInfo, label: 'NTN Info', value: values.NTN},
            {
              icon: icons.gstRegistrationsStatus,
              label: 'GST Registrations Status',
              value: values.GSTDESC,
            },

            {
              icon: icons.strnInfo,
              label: 'STRN Info',
              value: values.STRN,
            },
            {
              icon: icons.salesPoint,
              label: 'Sale Point',
              value: values.SALEPOINT,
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

        }))

        setData(formattedData);

      }
    }catch(error){
      console.log("error while fetching data : ",  error)
    }
   
  }


 
  return {
    states:{
      data,
    },

  };
};
export default useProfileViewModel;
