import {images} from '../assets';

const useFertilizerViewModel = () => {
  const data = [
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.boran,
    },
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.boran,
    },
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.boran,
    },
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.boran,
    },
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.boran,
    },
  ];

  return {
    states: {
      data,
    },
  };
};

export default useFertilizerViewModel;
