import React from 'react';
import AuthorityLettersView from '../../views/AuthorityLettersView';
import useAuthorityLettersViewModel from '../../viewmodels/useAuthorityLettersViewModel';

const AuthorityLetters = ({navigation}) => {
  const {states, functions} = useAuthorityLettersViewModel({navigation});
  const {data, loading, scrollViewRef, search, filterData, pdfLoading} = states;
  const {
    getF1Details,
    toggleAccordion,
    scrollToTop,
    onPressViewAndDownload,
    setSearch,
    scrollToEnd,
  } = functions;
  return (
    <AuthorityLettersView
      scrollViewRef={scrollViewRef}
      scrollToTop={scrollToTop}
      scrollToEnd={scrollToEnd}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressViewAndDownload={onPressViewAndDownload}
      setSearch={setSearch}
      data={data}
      loading={loading}
      search={search}
      filterData={filterData}
      pdfLoading={pdfLoading}
    />
  );
};
export default AuthorityLetters;
