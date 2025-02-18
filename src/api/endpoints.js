const endpoints = {
  order: {
    getPendingOrders: 'ZSDAPOSUMM_SRV/ZSDAPOSumm?sap-client=500&$format=json',
  },
  profile : {
    getProfile : "https://ffcportal.ffc.com.pk:8856/sap/opu/odata/sap/ZSDAPROFILE1_SRV/ZSDAProfile1?sap-client=500&$filter=CUSTCODE eq '1007983'&$format=json"
  }
};
export default endpoints;
