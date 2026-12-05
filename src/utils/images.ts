// Static image imports for Expo export compatibility
export const dishImages: { [key: string]: any } = {
  feijoada: require('../../assets/images/feijoada.jpg'),
  picanha: require('../../assets/images/picanha.jpg'),
  moqueca: require('../../assets/images/moqueca.jpg'),
  parmegiana: require('../../assets/images/parmegiana.jpg'),
  strogonoff: require('../../assets/images/strogonoff.jpg'),
  burger: require('../../assets/images/burger.jpg'),
  xtudo: require('../../assets/images/xtudo.jpg'),
  bauru: require('../../assets/images/bauru.jpg'),
  pastel: require('../../assets/images/pastel.jpg'),
  coca: require('../../assets/images/coca.jpg'),
  guarana: require('../../assets/images/guarana.jpg'),
  suco: require('../../assets/images/suco.jpg'),
  agua: require('../../assets/images/agua.jpg'),
  cerveja: require('../../assets/images/cerveja.jpg'),
  petitgateau: require('../../assets/images/petitgateau.jpg'),
  pudim: require('../../assets/images/pudim.jpg'),
  brigadeiro: require('../../assets/images/brigadeiro.jpg'),
  tortadelimao: require('../../assets/images/tortadelimao.jpg'),
};

export const getDishImage = (imageName: string) => {
  return dishImages[imageName] || dishImages.burger;
};
