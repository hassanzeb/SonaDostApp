import React from 'react';
import AccountBalanceView from '../../views/AccountBalanceView';
import useAccountBalacnceViewModel from '../../viewmodels/useAccountBalacnceViewModel';

const AccountBalance = () => {
  const {states} = useAccountBalacnceViewModel();
  const {headers, data} = states;
  return <AccountBalanceView data={data} headers={headers} />;
};

export default AccountBalance;
