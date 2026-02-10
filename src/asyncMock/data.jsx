export const products = [

//{
//  id: 1,
//  name: 'Reloj Citizen Analógico Eco Drive Hombre Promaster',
//    description:'Reloj Citizen Promaster para hombre con tecnología Eco-Drive, caja y malla de acero inoxidable y resistencia al agua hasta 200 m.',
//    stock: 20,
//    price: 1800000,
//    category: 'hombre',
//    img: '/Citizen-Hombre-Promaster.webp',
//  },
  {
    
    name: 'Reloj Citizen Cronógrafo Quartz Hombre',
    description:'Reloj Quartz para hombre con cronógrafo, caja y malla de acero inoxidable y resistencia al agua hasta 10 ATM.',
    stock: 15,
    price: 740000,
    category: 'hombre',
    img: '/Citizen-Hombre-Cronografo.webp',
  },
  {
    
    name: 'Reloj Citizen Eco Drive Mujer',
    description:'Reloj Eco-Drive para mujer con diseño elegante, cristal de zafiro y resistencia al agua hasta 5 ATM.',
    stock: 10,
    price: 1400000,
    category: 'mujer',
    img: '/Citizen-Mujer-Eco-Drive.webp',
  },
  {
    
    name: 'Reloj Citizen Eco Drive Mujer Madreperla',
    description:'Reloj Eco-Drive para mujer con esfera madreperla y cristal de zafiro.',
    stock: 5,
    price: 1300000,
    category: 'mujer',
    img: '/Citizen-Mujer-Eco-Drive-Azul.webp',
  },
  {
    
    name: 'Reloj Citizen Quartz Mujer',
    description:'Reloj Quartz para mujer, ideal para uso diario con diseño clásico.',
    stock: 8,
    price: 480000,
    category: 'mas-vendidos',
    img: '/Citizen-Mujer-Quartz.webp',
  },
  {
    
    name: 'Reloj Citizen Promaster Eco Drive Hombre',
    description:'Reloj Eco-Drive para hombre con múltiples funciones y resistencia profesional.',
    stock: 12,
    price: 2800000,
    category: 'mas-vendidos',
    img: '/Citizen-Hombre-Eco-Drive-Promaster.webp',
  },
  {
    
    name: 'Reloj Citizen Quartz Mujer Azul',
    description:'Reloj Quartz para mujer con diseño delicado y elegante.',
    stock: 18,
    price: 500000,
    category: 'nuevos',
    img: '/Citizen-Mujer-Quartz-Azul.webp',
  },
  {
    
    name: 'Reloj Citizen Cronógrafo Eco Drive Hombre',
    description:'Reloj Eco-Drive para hombre con cronógrafo y estilo deportivo.',
    stock: 7,
    price: 1100000,
    category: 'nuevos',
    img: '/Citizen-Hombre-Cronografo-Rojo.webp',
  },
];

let error = false;

export const getProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (error) {
        reject("Error al obtener los productos");
      } else {
        resolve(products);
      }
    }, 2000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === Number(id)));
    }, 1000);
  });
};