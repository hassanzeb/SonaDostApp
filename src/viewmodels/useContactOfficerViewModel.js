const useContactOfficerViewModel = () => {
  const data = [
    {
      title: 'Head of sale district',
      name: 'Sanaullah Khan',
      cell: '03003875386',
      email: 'hos_multan@ffc.com.pk',
    },
    {
      title: 'Agri Services Officer',
      name: 'Niaz Ahmed',
      cell: '03337202234',
      email: 'aso_multan@ffc.com.pk',
    },
  ];

  return {
    states: {
      data,
    },
  };
};

export default useContactOfficerViewModel;
