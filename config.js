// const CURRENT_ENVIORNMENT = 'PROD';
const CURRENT_ENVIORNMENT = 'PROD';
// const client = '330';
// const port = '8854';
// const port = '8856;
// const client = '200';
// const port = '8853';

const PORT = CURRENT_ENVIORNMENT === 'PROD' ? '8856' : '8854';
const CLIENT = CURRENT_ENVIORNMENT === 'PROD' ? '500' : '330';
const BASE_URL = `https://ffcportal.ffc.com.pk:${PORT}/sap/opu/odata/sap/`;
const USER_NAME = CURRENT_ENVIORNMENT === 'PROD' ? 'IEXPINTG' : 'IEXPINTG';
const PASSWORD =
  CURRENT_ENVIORNMENT === 'PROD'
    ? '<(vTN[hmMfCy#yNfa%Ky<(vS5uN<WQrYWbfCc}cP'
    : 'Apple@12345';

export {BASE_URL, USER_NAME, PASSWORD, CLIENT};
