/* ==========================================================================
   MAYUR FOODS — MENU DATA
   This is the ONLY file you need to edit to change the menu.
   The page builds itself from this list.

   Every dish below is a SAMPLE to show the layout. None of it is the confirmed menu.

   To confirm a dish:      set  sample: false   and give it a real price, e.g. price: 12.5
   To add a dish:          copy one { name: ... } line and edit it
   To remove a dish:       delete its { ... }, line
   To add a category:      copy a whole { id: ..., items: [ ... ] } block
   price: null             shows "Price to come"
   veg: true               shows a "Vegetarian" label
   layout:                 'a' photo left, 'b' photo right, 'c' wide photo above
   tone:                   section background: 'ivory', 'ivory-deep', 'burgundy', 'green'
   image:                  photo file in assets/images/ (replace the file to change the photo)
   ========================================================================== */
window.MAYUR_MENU = {
  categories: [
    {
      id: 'starters', name: 'Starters', layout: 'a', tone: 'ivory', photoTone: 'earth',
      intro: 'Small plates to begin with, made for sharing.',
      image: 'assets/images/menu-starters.jpg', imageAlt: 'Starters on a shared table',
      items: [
        { name: 'Vegetable samosa', description: 'Crisp pastry filled with spiced potato and peas, served with tamarind and mint chutneys.', price: null, veg: true, sample: true },
        { name: 'Chicken momo', description: 'Steamed dumplings filled with seasoned chicken, served with a tomato achar.', price: null, sample: true },
        { name: 'Paneer tikka', description: 'Paneer marinated in yogurt and spices, grilled and served with mint chutney.', price: null, veg: true, sample: true },
        { name: 'Aloo tikki chaat', description: 'Spiced potato patties topped with yogurt, chutneys and crisp sev.', price: null, veg: true, sample: true },
        { name: 'Chicken choila', description: 'Grilled chicken tossed with ginger, garlic, chilli and mustard oil, in the style of Nepalese choila.', price: null, sample: true }
      ]
    },
    {
      id: 'nepalese', name: 'Nepalese specialties', layout: 'b', tone: 'ivory-deep', photoTone: 'deep',
      intro: 'Dishes from the Nepalese table.',
      image: 'assets/images/menu-nepalese.jpg', imageAlt: 'Nepalese dishes',
      items: [
        { name: 'Dal bhat tarkari', description: 'Lentil soup, steamed rice, a seasonal vegetable curry and pickle, served together on one plate.', price: null, veg: true, sample: true },
        { name: 'Thukpa', description: 'Noodle soup in a warming spiced broth with vegetables.', price: null, sample: true },
        { name: 'Chicken sekuwa', description: 'Chicken marinated in spices and grilled over high heat, served with lime and onion.', price: null, sample: true },
        { name: 'Aloo tama', description: 'A tangy curry of potato and fermented bamboo shoot.', price: null, veg: true, sample: true }
      ]
    },
    {
      id: 'indian', name: 'Indian specialties', layout: 'a', tone: 'ivory', photoTone: 'burgundy',
      intro: 'Classics from across the Indian kitchen.',
      image: 'assets/images/menu-indian.jpg', imageAlt: 'Indian dishes',
      items: [
        { name: 'Tandoori chicken', description: 'Chicken marinated in yogurt and spices, cooked in the tandoor.', price: null, sample: true },
        { name: 'Dal makhani', description: 'Black lentils simmered slowly with butter and cream.', price: null, veg: true, sample: true },
        { name: 'Butter chicken', description: 'Tandoori chicken in a smooth tomato, butter and cream sauce.', price: null, sample: true },
        { name: 'Chole bhature', description: 'Spiced chickpea curry served with soft, fried bread.', price: null, veg: true, sample: true }
      ]
    },
    {
      id: 'vegetarian', name: 'Vegetarian dishes', layout: 'b', tone: 'ivory-deep', photoTone: 'gold',
      intro: 'Vegetarian mains from the Indian kitchen.',
      image: 'assets/images/menu-vegetarian.jpg', imageAlt: 'Vegetarian curries',
      items: [
        { name: 'Palak paneer', description: 'Paneer in a smooth, lightly spiced spinach sauce.', price: null, sample: true },
        { name: 'Paneer butter masala', description: 'Paneer in a rich tomato and butter sauce.', price: null, sample: true },
        { name: 'Baingan bharta', description: 'Smoky roasted aubergine cooked with onion, tomato and spices.', price: null, sample: true },
        { name: 'Mixed vegetable korma', description: 'Vegetables in a mild, creamy sauce.', price: null, sample: true }
      ]
    },
    {
      id: 'non-vegetarian', name: 'Non-vegetarian dishes', layout: 'a', tone: 'ivory', photoTone: 'earth',
      intro: 'Curries and mains with chicken, lamb, goat and fish.',
      image: 'assets/images/menu-non-vegetarian.jpg', imageAlt: 'Non-vegetarian curries',
      items: [
        { name: 'Lamb rogan josh', description: 'Lamb in a deep red curry of aromatic spices, in the Kashmiri style.', price: null, sample: true },
        { name: 'Goat curry', description: 'Goat on the bone, simmered with onion, tomato and whole spices.', price: null, sample: true },
        { name: 'Chicken tikka masala', description: 'Grilled chicken pieces in a spiced tomato and cream sauce.', price: null, sample: true },
        { name: 'Fish curry', description: 'White fish in a tangy tomato and coconut sauce.', price: null, sample: true }
      ]
    },
    {
      id: 'rice', name: 'Rice and biryani', layout: 'c', tone: 'green', photoTone: 'deep',
      intro: 'Rice dishes to go with a curry, or to be a meal on their own.',
      image: 'assets/images/menu-rice.jpg', imageAlt: 'Biryani in a serving pot',
      items: [
        { name: 'Chicken biryani', description: 'Basmati rice layered with spiced chicken and cooked together.', price: null, sample: true },
        { name: 'Lamb biryani', description: 'Basmati rice layered with spiced lamb and cooked together.', price: null, sample: true },
        { name: 'Vegetable biryani', description: 'Basmati rice cooked with vegetables and whole spices.', price: null, veg: true, sample: true },
        { name: 'Jeera rice', description: 'Basmati rice tempered with cumin.', price: null, veg: true, sample: true }
      ]
    },
    {
      id: 'breads', name: 'Breads', layout: 'a', tone: 'ivory', photoTone: 'gold',
      intro: 'Flatbreads for tearing, sharing and soaking up sauce.',
      image: 'assets/images/menu-breads.jpg', imageAlt: 'Freshly baked flatbreads',
      items: [
        { name: 'Plain naan', description: 'Soft leavened bread baked in the tandoor.', price: null, sample: true },
        { name: 'Garlic naan', description: 'Naan topped with garlic and herbs.', price: null, sample: true },
        { name: 'Tandoori roti', description: 'Whole wheat flatbread baked in the tandoor.', price: null, sample: true },
        { name: 'Laccha paratha', description: 'Layered whole wheat flatbread.', price: null, sample: true }
      ]
    },
    {
      id: 'desserts', name: 'Desserts', layout: 'b', tone: 'burgundy', photoTone: 'gold',
      intro: 'Something sweet to finish.',
      link: { href: 'sweets.html', text: 'Indian sweets to take home are on the Mayur Mithai page' },
      image: 'assets/images/menu-desserts.jpg', imageAlt: 'Indian desserts',
      items: [
        { name: 'Gulab jamun', description: 'Soft milk dumplings soaked in a light, fragrant syrup.', price: null, sample: true },
        { name: 'Rasmalai', description: 'Soft cheese dumplings in chilled, sweetened milk.', price: null, sample: true },
        { name: 'Kheer', description: 'Rice pudding simmered with milk and cardamom.', price: null, sample: true },
        { name: 'Sel roti', description: 'A sweet, ring-shaped Nepalese rice bread.', price: null, sample: true }
      ]
    },
    {
      id: 'beverages', name: 'Beverages', layout: 'c', tone: 'ivory-deep', photoTone: 'earth',
      intro: 'Tea, lassi and cold drinks.',
      image: 'assets/images/menu-beverages.jpg', imageAlt: 'Tea and lassi',
      items: [
        { name: 'Masala chai', description: 'Black tea simmered with milk and spices.', price: null, sample: true },
        { name: 'Mango lassi', description: 'Yogurt drink blended with mango.', price: null, sample: true },
        { name: 'Salted lassi', description: 'Chilled, lightly salted yogurt drink.', price: null, sample: true },
        { name: 'Fresh lime soda', description: 'Lime and soda, sweet or salted.', price: null, sample: true }
      ]
    }
  ]
};
