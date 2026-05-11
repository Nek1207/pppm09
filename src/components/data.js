// data.js
import product1 from '../assets/product1.png'
import product2 from '../assets/product2.png'
import product3 from '../assets/product3.png'
import product4 from '../assets/product4.png'
import product5 from '../assets/product5.png'
import product6 from '../assets/product6.png'
import product7 from '../assets/product7.png'
import product8 from '../assets/product8.png'

const products = [
   {
    id: 1,
    img: product1,  // используем импортированную переменную
    title: 'Dry food',
    rating: '4.0',
    price: '$18.00',
    category: 'dog',
},
   {
    id: 2,
    img: product2,
    title: 'Canned dog food',
    rating: '4.0',
    price: '$8.00',
    category: 'dog',
},
  {
    id: 3,
    img: product3,
    title: 'Treats for cats',
    rating: '5.0',
    price: '$5.00',
    category: 'cat',
},
  {
    id: 4,
    img: product4,
    title: 'Pate for dogs',
    rating: '5.0',
    price: '$7.00',
    category: 'dog',
},
  {
    id: 5,
    img: product5,
    title: 'Dry cat food',
    rating: '3.0',
    price: '$10.00',
    category: 'cat',
},
  {
    id: 6,
    img: product6,
    title: 'Food for parrots',
    rating: '5.0',
    price: '$12.00',
    category: 'bird',
},
  {
    id: 7,
    img: product7,
    title: 'Canned dog food',
    rating: '4.5',
    price: '$15.00',
    category: 'dog',
},
  {
    id: 8,
    img: product8,
    title: 'Candy for cats',
    rating: '5.0',
    price: '$3.00',
    category: 'cat',
},
]

export default products;