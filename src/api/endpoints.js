const endpoints = {
  order: {
    getPendingOrders: 'ZSDAPOSUMM_SRV/ZSDAPOSumm',
    getPendingOrderDetails: 'ZSDAPODET_SRV/ZSDAPODet',
    getLast30DaysOrder: 'ZSDA30ORDERS_SRV/ZSDA30Orders',
    getLast60DaysOrder: 'ZSDA60ORDERS_SRV/ZSDA60Orders',
    getSaleOrderReport: 'ZSDAORDERSS_SRV/ZSDAOrderss',
    getOrderPrice: 'ZIX_PRICE_SIMULATE_SRV/GETPRICESet',
    getOrderJourney: 'ZIX_SO_JOURNEY_SRV/GETHISTORYSet',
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
    getSalesOrderRequest: `ZIX_SO_REQ_SRV/GetSORequestLogSet`,
    previousYear: custCode =>
      `ZSDASALEPREVYRNEW_SRV/ZSDASalePrevYrNew('${custCode}')`,
    createOrderRequest: `ZIX_SO_REQ_SRV/SalesOrderRequestLogSet`,
    createOrder: 'ZIX_SO_SRV/SALESORDERSet',
    getPaymentTerms: 'ZIX_PAYMENT_TERMS_SRV/GetPaytermSet',
    checkPlanTransportOption: 'ZIX_PLANT_OC_DEALER_SRV/GETOCSet',
    sorEmail: 'ZIX_NOTIFICATIONS_SRV/SENDSet',
    getPdf: 'ZIX_SO_PRINT_SRV/GETPDFSet',
    getAnualSalesCertificate: 'ZIX_SALES_CERTIFICATE_SRV/GETPDFSet',
    getSalesAnalysisReport: 'ZIX_SALES_ANALYSIS_SRV/GETDATASet',
    getDealerAccountStatment: 'ZIX_ACC_STATEMENT_SRV/GET_PDFSet',
    openOrders: 'ZIX_OPEN_WH_SO_SRV/OPENSOSet',
  },
  account: {
    signup: 'ZIX_APP_AUTHENTICATE_SRV/SIGNUPSet',
    login: 'ZIX_APP_AUTHENTICATE_SRV/LoginSet',
    balance: 'ZIX_FI_BALANCE_SRV/GETSUMMARYSet',
    balances: 'ZIX_FI_BALANCE_SRV/GETBALANCESet',
    issuingStore: 'ZWHCAPN_SRV/ZWhCap',
    verifyDealer: 'ZIX_CUST_VERIF_SRV/ZSDADealVerifSet',
    generateOtp: 'ZIX_APP_AUTHENTICATE_SRV/OTPSet',
    permissions: 'ZIX_BLOCK_SRV/GETBLOCKSet',
    getSaleOfficerEmail: 'ZCONTACTS_SRV/ZSDAContact1',
    getSaleOfficerBasedOnId: id => `ZCONTACTS_SRV/ZSDAContact1('${id}')`,
    logout: 'ZIX_APP_AUTHENTICATE_SRV/LogoutSet',
    changePassword: 'ZIX_APP_AUTHENTICATE_SRV/ChangePasswordSet',
  },
  invoice: {
    getInvoice: 'ZSDAINVOICES_SRV/ZSDAInvoices',
    invoiceNotif: 'ZSDAINVNOTNEW_SRV/ZSDAInvNotNew',
  },
  dashboard: {
    getStats: 'ZSDAKPISUMMARY_SRV/ZSDAKPISummary',
  },
  notification: {
    getNotif: 'ZSDANOTIFTILES_SRV/ZSDANotifTiles',
    getInvoiceCancellation: 'ZSDAINVNOTCAN_SRV/ZSDAInvNotCan',
    markNotificationAsRead: 'ZSDA_SERVICES_SRV/ZSDA_NOTIFICATIONSSet',
    fiCancellation: 'ZSDAFINOTCAN2_SRV/ZSDAFiNotCan2',
    getOrders: 'ZSDAORDNOTNEW_SRV/ZSDAOrdNotNew',
    cancelledOrders: 'ZSDAORDNOTCAN_SRV/ZSDAOrdNotCan',
    otherNotifications: 'ZSDANOTOTHERS_SRV/ZSDANotOthers',
    fiNotifications: 'ZSDAFINOTNEW2_SRV/ZSDAFiNotNew2',
    invoiceCancellations: 'ZSDAINVNOTCAN_SRV/ZSDAInvNotCan',
  },
  tec: {
    getTaxData: 'ZVASSTAXCERT_SRV/ZVASSTaxCert',
  },
  topup: {
    createNewTopUp: 'ZIX_TOPUP_SRV/TOPUPSet',
    getAllRequests: 'ZIX_TOPUP_SRV/GETTOPUPSet',
  },
  contact: {
    details: DIST => `ZSDACONTACT_SRV/ZSDAContact('${DIST}')`,
  },
  products: {
    getList: 'ZIX_MAT_MASS_SRV/GETPRODUCTSSet',
    getImages: 'ZIX_SRV_MAT_IMAGE_SRV/DetailSet ',
  },
  fi: {
    getFi: 'ZIX_FI_SRV/GETFISet',
  },
  quota: {
    getProductWise: 'ZIX_QUOTA_SRV/GETPRODUCTSSet',
    getDealerWise: 'ZIX_QUOTA_SRV/GETDEALERSet',
    getBothDealerAndProdut: 'ZIX_QUOTA_SRV/GETQUOTASet',
  },
  authority: {
    getRequests: 'ZIX_AUTHORITY_SRV/AUTHORITYSet',
    getPdf: 'ZIX_AUTHORITYLTR_PRINT_SRV/GetPrintSet',
    createAuthorityLetter: 'ZIX_AUTHORITY_SRV/AUTHORITYSet',
  },
};
export default endpoints;
