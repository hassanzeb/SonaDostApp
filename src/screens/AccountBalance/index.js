import React from 'react';
import AccountBalanceView from '../../views/AccountBalanceView';
import useAccountBalacnceViewModel from '../../viewmodels/useAccountBalacnceViewModel';

const AccountBalance = () => {
  const {states, functions} = useAccountBalacnceViewModel();
  const {headers, data, loading, dealerName, dealerCode} = states;
  const {returnBalances} = functions;
  return (
    <AccountBalanceView
      dealerName={dealerName}
      dealerCode={dealerCode}
      loading={loading}
      data={data}
      headers={headers}
      returnBalances={returnBalances}
    />
  );
};

export default AccountBalance;
