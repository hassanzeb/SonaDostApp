import React from 'react';
import AuthorityLettersView from '../../views/AuthorityLettersView';
import useAuthorityLettersViewModel from '../../viewmodels/useAuthorityLettersViewModel';

const AuthorityLetters = () => {
  const {states, functions} = useAuthorityLettersViewModel();
  const {data, loading, scrollViewRef} = states;
  const {
    getF1Details,
    toggleAccordion,
    scrollToTop,
    onPressView,
    onPressDownload,
  } = functions;
  return (
    <AuthorityLettersView
      scrollViewRef={scrollViewRef}
      scrollToTop={scrollToTop}
      getF1Details={getF1Details}
      toggleAccordion={toggleAccordion}
      onPressView={onPressView}
      onPressDownload={onPressDownload}
      data={data}
      loading={loading}
    />
  );
};
export default AuthorityLetters;
