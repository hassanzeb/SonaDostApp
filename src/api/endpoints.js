const endpoints = {
  order: {
    getPendingOrders: 'ZSDAPOSUMM_SRV/ZSDAPOSumm',
    getPendingOrderDetails: 'ZSDAPODET_SRV/ZSDAPODet',
  },
  dtp: {
    getTax: custCode => `ZSDATAX_SRV/ZSDATax('${custCode}')`,
    getDtp: 'ZDTP_SRV/ZDTP',
  },
  profile : {
    getProfile :"ZSDAPROFILE1_SRV/ZSDAProfile1"
},
  sales: {
    profile: custCode => `ZDSALE_NSRV/ZDealerSale('${custCode}')`,
  },
};
export default endpoints;
