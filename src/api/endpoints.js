const endpoints = {
  order: {
    getPendingOrders: 'ZSDAPOSUMM_SRV/ZSDAPOSumm',
    getPendingOrderDetails: 'ZSDAPODET_SRV/ZSDAPODet',
  },
  dtp: {
    getTax: custCode => `ZSDATAX_SRV/ZSDATax('${custCode}')`,
    getDtp: 'ZDTP_SRV/ZDTP',
  },
};
export default endpoints;
