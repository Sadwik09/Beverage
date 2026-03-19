export const NUTRITION_DATA = {
  juice:       { calories: 110, sugar: 22, caffeine: 0,  vitaminC: 62, protein: 1.7, hydration: 88 },
  soda:        { calories: 42,  sugar: 10, caffeine: 10, vitaminC: 0,  protein: 0,   hydration: 72 },
  tea:         { calories: 2,   sugar: 0,  caffeine: 40, vitaminC: 0,  protein: 0,   hydration: 95 },
  coffee:      { calories: 5,   sugar: 0,  caffeine: 95, vitaminC: 0,  protein: 0.3, hydration: 80 },
  energy:      { calories: 45,  sugar: 11, caffeine: 80, vitaminC: 0,  protein: 0,   hydration: 65 },
  traditional: { calories: 98,  sugar: 8,  caffeine: 0,  vitaminC: 1,  protein: 5.7, hydration: 82 },
  smoothie:    { calories: 180, sugar: 24, caffeine: 0,  vitaminC: 45, protein: 8,   hydration: 78 },
  water:       { calories: 5,   sugar: 0,  caffeine: 0,  vitaminC: 3,  protein: 0,   hydration: 100 },
}

export const NUTRITION_METRICS = [
  { key: 'calories',  label: 'Calories',       unit: 'kcal', max: 200, higherIsBetter: false },
  { key: 'sugar',     label: 'Sugar',           unit: 'g',    max: 30,  higherIsBetter: false },
  { key: 'caffeine',  label: 'Caffeine',        unit: 'mg',   max: 100, higherIsBetter: null },
  { key: 'vitaminC',  label: 'Vitamin C',       unit: 'mg',   max: 70,  higherIsBetter: true },
  { key: 'protein',   label: 'Protein',         unit: 'g',    max: 10,  higherIsBetter: true },
  { key: 'hydration', label: 'Hydration Score', unit: '%',    max: 100, higherIsBetter: true },
]

export const GLOBAL_ORIGINS = [
  { id: 'ethiopia', name: 'Ethiopia', beverage: 'Coffee', x: 56.5, y: 47, story: 'Birthplace of Coffea arabica, discovered ~850 CE by goat herder Kaldi', year: '~850 CE' },
  { id: 'china',    name: 'China',    beverage: 'Tea',    x: 76,   y: 35, story: 'Emperor Shen Nong discovered tea in 2737 BCE when leaves fell into boiling water', year: '~2737 BCE' },
  { id: 'india',    name: 'India',    beverage: 'Lassi',  x: 67,   y: 42, story: 'Punjab region has been churning yogurt-based lassi for over 4,000 years', year: '~2000 BCE' },
  { id: 'usa',      name: 'USA',      beverage: 'Soda',   x: 18,   y: 35, story: 'Joseph Priestley invented carbonated water in 1767; Coca-Cola followed in 1886', year: '1767 CE' },
  { id: 'mexico',   name: 'Mexico',   beverage: 'Aguas Frescas', x: 16, y: 44, story: 'Pre-colonial Mesoamerican tradition of fruit-infused water drinks', year: '~1000 CE' },
  { id: 'brazil',   name: 'Brazil',   beverage: 'Guaraná', x: 30, y: 60, story: 'Amazonian guaraná seeds used by indigenous tribes for energy and endurance', year: '~1000 CE' },
  { id: 'japan',    name: 'Japan',    beverage: 'Matcha', x: 82,  y: 34, story: 'Zen Buddhist monks developed powdered matcha tea ceremony in 12th century', year: '~1191 CE' },
]

export const SEASONAL_DRINKS = {
  1:  [{ name: 'Saffron Cardamom Green Tea', emoji: '🍵', desc: 'A hot aromatic green tea for cold winter mornings' }, { name: 'Spiced Milk Tea', emoji: '☕', desc: 'Black tea simmered with milk and warming spices' }],
  2:  [{ name: 'Turmeric Milk', emoji: '🥛', desc: 'Warm milk with turmeric, pepper, and mild sweetness' }, { name: 'Almond Saffron Milk', emoji: '🥜', desc: 'Hot almond-infused milk with saffron aroma' }],
  3:  [{ name: 'Festival Nut Milk', emoji: '🥛', desc: 'Chilled milk blend with nuts, fennel, and spices' }, { name: 'Fermented Carrot Drink', emoji: '🥕', desc: 'Tangy probiotic drink made from black carrots' }],
  4:  [{ name: 'Raw Mango Cooler', emoji: '🥭', desc: 'Refreshing green mango drink with cumin and salt' }, { name: 'Cumin Mint Cooler', emoji: '🍹', desc: 'Cooling digestive drink with mint and roasted cumin' }],
  5:  [{ name: 'Mango Yogurt Smoothie', emoji: '🥭', desc: 'Creamy mango and yogurt drink for summer afternoons' }, { name: 'Fresh Sugarcane Juice', emoji: '🧃', desc: 'Pressed sugarcane with lemon and ginger notes' }],
  6:  [{ name: 'Salted Lemon Water', emoji: '🍋', desc: 'Lemon hydration drink with mineral salt and cumin' }, { name: 'Spiced Buttermilk', emoji: '🥛', desc: 'Light yogurt drink seasoned for heat relief' }],
  7:  [{ name: 'South Indian Filter Coffee', emoji: '☕', desc: 'Strong brewed coffee served with frothed milk' }, { name: 'Ginger Milk Tea', emoji: '🫖', desc: 'Hot milk tea with fresh ginger during rainy days' }],
  8:  [{ name: 'Tender Coconut Water', emoji: '🥥', desc: 'Naturally sweet electrolyte-rich hydration drink' }, { name: 'Wood Apple Cooler', emoji: '🍹', desc: 'Pulp-based cooler known for digestive comfort' }],
  9:  [{ name: 'Roasted Gram Cooler', emoji: '🥤', desc: 'Protein-rich chilled drink made from roasted gram flour' }, { name: 'Kokum Coconut Digestive', emoji: '🥥', desc: 'Tangy kokum and coconut drink after meals' }],
  10: [{ name: 'Saffron Milk', emoji: '🥛', desc: 'Festive warm milk infused with saffron strands' }, { name: 'Cardamom Milk Tea', emoji: '☕', desc: 'Fragrant tea with cardamom and milk' }],
  11: [{ name: 'Holy Basil Ginger Tea', emoji: '🍵', desc: 'Herbal tea for seasonal weather transitions' }, { name: 'Salted Pink Milk Tea', emoji: '🫖', desc: 'Savory pink tea served warm in cooler weather' }],
  12: [{ name: 'Hot Almond Milk', emoji: '🥛', desc: 'Rich winter milk with crushed almonds and saffron' }, { name: 'Jaggery Milk Tea', emoji: '☕', desc: 'Tea sweetened with unrefined cane jaggery' }],
}
