import AccountBalance from '../screens/AccountBalance';

const endpoints = {
  order: {
    getPendingOrders: 'ZSDAPOSUMM_SRV/ZSDAPOSumm',
    getPendingOrderDetails: 'ZSDAPODET_SRV/ZSDAPODet',
    getLast30DaysOrder: 'ZSDA30ORDERS_SRV/ZSDA30Orders',
    getLast60DaysOrder: 'ZSDA60ORDERS_SRV/ZSDA60Orders',
  },
  dtp: {
    getTax: custCode => `ZSDATAX_SRV/ZSDATax('${custCode}')`,
    getDtp: 'ZDTP_SRV/ZDTP',
  },
  profile: {
    getProfile: 'ZSDAPROFILE1_SRV/ZSDAProfile1',
  },
  sales: {
    profile: custCode => `ZDSALE_NSRV/ZDealerSale('${custCode}')`,
    currentMonth: '',
  },
  account: {
    balance: 'ZSDADBALANCE_SRV/ZSDADBalance',
  },
  invoice :{
    getInvoice : "ZSDAINVOICES_SRV/ZSDAInvoices"
 
  }
};
export default endpoints;
