import {icons} from '../assets';

const useOftRegistrationViewModel = () => {
  const data = [{icon: icons.hbl}, {icon: icons.mcb}];

  return {
    states: {
      data,
    },
  };
};

export default useOftRegistrationViewModel;
