import React from 'react';
import AuthorityLettersView from '../../views/AuthorityLettersView';
import useAuthorityLettersViewModel from '../../viewmodels/useAuthorityLettersViewModel';

const AuthorityLetters = ({navigation}) => {
  const {states, functions} = useAuthorityLettersViewModel({navigation});
  const {data, loading, scrollViewRef, search, filterData} = states;
  const {
    getF1Details,
    toggleAccordion,
    scrollToTop,
    onPressView,
    onPressDownload,
    setSearch,
  } = functions;
  return (
    <AuthorityLettersView
      scrollViewRef={scrollViewRef}
      scrollToTop={scrollToTop}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressView={onPressView}
      onPressDownload={onPressDownload}
      setSearch={setSearch}
      data={data}
      loading={loading}
      search={search}
      filterData={filterData}
    />
  );
};
export default AuthorityLetters;
