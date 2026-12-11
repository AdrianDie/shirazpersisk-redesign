// MERK: menyen er forhåndsrendret inn i HTML-en (for Google og KI-søk). Etter endring her: kjør
//   python C:/Users/adria/website-mirrors/_verktoy/forhandsrender-meny.py <meny-side.html>
// på både norsk og engelsk menyside, ellers viser HTML-kilden gammel meny (nettleseren viser alltid riktig).
(function(){
  "use strict";

  // English translation of menu-data.js. Keep prices and items in sync with
  // the Norwegian file when the menu changes.
  var MENU = {
    delingsretter: {
      label: "Sharing menus",
      heading: "Sharing menus",
      note: "Social menus put together for the whole table.",
      items: [
        { name: "6-course sharing menu", desc: "A journey through Persian food traditions, composed to be enjoyed together. Minimum 2 people. Wine pairing: 500,- per person.", priceLabel: "569,-", priceSuffix: "per person" },
        { name: "9-course sharing menu", desc: "A journey through Persian food traditions, composed to be enjoyed together. Minimum 2 people. Wine pairing: 590,- per person.", priceLabel: "649,-", priceSuffix: "per person" },
        { name: "Grill Mix sharing menu", desc: "A generous, social grill experience: kobideh, joje kebab, chenjeh and lamb chops (dande kebab), served with grilled tomato, rice and lavash bread. Minimum 2 people. Allergens: milk, wheat.", priceLabel: "449,-", priceSuffix: "per person" }
      ]
    },
    forretter: {
      label: "Starters",
      heading: "Starters",
      note: "All starters are served with lavash bread (wheat).",
      items: [
        { name: "Kashk & Bademjan", desc: "Aubergine with fried and dried mint, aromatic turmeric and onion. Allergens: milk.", price: 115 },
        { name: "Suppe Joo", desc: "A hearty oat soup with tomato purée, onion, tomatoes and carrot. Allergens: wheat.", price: 125 },
        { name: "Hummus", desc: "Chickpeas with tahini, garlic and olive oil. Allergens: sesame.", price: 125 },
        { name: "Burani Bademjan", desc: "Grilled aubergine in a delicate combination with yoghurt, garlic and spices. Allergens: milk.", price: 115 },
        { name: "Zeytoon Parvardeh", desc: "Traditional northern Iranian marinated olives with walnuts, pomegranate molasses, garlic and aromatic herbs. Allergens: walnuts.", price: 75 },
        { name: "Sabzi & Panir", desc: "Lavash bread served with feta cheese, fresh herbs, radishes and walnuts. A classic Persian starter. Allergens: gluten (wheat), milk, walnuts.", price: 125 },
        { name: "Torshi", desc: "Traditional Persian pickled vegetables marinated in vinegar and aromatic spices.", price: 65 }
      ]
    },
    tilbehor: {
      label: "Sides",
      heading: "Sides",
      items: [
        { name: "Mast Khiar", desc: "Fresh yoghurt with cucumber and aromatic mint. Allergens: milk.", price: 80 },
        { name: "Mast Mosir", desc: "Yoghurt flavoured with mosir (Persian shallot). Allergens: milk.", price: 80 },
        { name: "Lavash bread", desc: "Allergens: wheat.", price: 20 }
      ]
    },
    grillretter: {
      label: "Grill",
      heading: "Grill dishes",
      note: "All grill dishes are served with grilled tomato and rice.",
      items: [
        { name: "Kobideh", desc: "Two juicy skewers of minced lamb, seasoned with onion and black pepper.", price: 340 },
        { name: "Joje Kebab", desc: "Grilled chicken fillet on skewers, marinated in yoghurt and aromatic saffron. Allergens: milk.", price: 350 },
        { name: "Chenjeh", desc: "Tender lamb fillet on skewers, marinated with onion, salt and black pepper.", price: 365 },
        { name: "Barg", desc: "Lamb sirloin, prepared on grill skewers.", price: 385 },
        { name: "Shiraz Special", desc: "Saffron and yoghurt marinated chicken fillet and minced lamb seasoned with onion and spices. Allergens: milk.", price: 395 },
        { name: "Dande Kebab", desc: "Four marinated lamb chops, grilled for a rich and juicy flavour.", price: 355 },
        { name: "Grilled Salmon", desc: "Grilled salmon with saffron marinade, black pepper, paprika and a fresh touch of lemon pepper. Allergens: fish.", price: 335 },
        { name: "Tikke Masti", desc: "Skewers of tender lamb fillet marinated in yoghurt, saffron, onion and Persian spices. Allergens: milk.", price: 369 },
        { name: "Joje Tikke Kebab", desc: "Juicy chicken thighs and wings marinated in yoghurt, saffron, lemon and Persian spices. Allergens: milk.", price: 330 },
        { name: "Meygoo Kebab", desc: "Argentine scampi prawns marinated in saffron, garlic, lemon and Persian spices, grilled over high heat. Allergens: shellfish, milk.", price: 369 }
      ]
    },
    gryteretter: {
      label: "Stews",
      heading: "Stews & rice dishes",
      items: [
        { name: "Ghorme Sabzi", desc: "Beef chuck in an aromatic stew with beans, herbs, lime and Persian spices. Served with rice.", price: 340 },
        { name: "Zereshk Polo Ba Morgh", desc: "Slow-cooked chicken thigh with aromatic spices, saffron and pistachios. Served with rice. Allergens: nuts.", price: 345 },
        { name: "Fesenjan", desc: "Chicken in a rich pomegranate and walnut sauce with a delicate touch of saffron. Served with rice. Allergens: nuts.", price: 355 },
        { name: "Gheyme Bademjan", desc: "Beef chuck in a rich sauce of tomato purée, turmeric and aromatic spices, with aubergine. Served with rice.", price: 355 },
        { name: "Gheyme", desc: "Beef chuck in an aromatic spice sauce with tomato and turmeric. Served with French fries and rice.", price: 340 },
        { name: "Dopiaze Meygo", desc: "Sautéed prawns with onion, French fries, turmeric, tomato purée and green chili. Served with rice. Allergens: shellfish.", price: 345 },
        { name: "Dal Adas", desc: "Vegetarian. An aromatic stew of red lentils, potato, tomato purée, onion, garlic and Persian spices. Served with rice.", price: 295 }
      ]
    },
    dessert: {
      label: "Dessert",
      heading: "Dessert",
      items: [
        { name: "Saffron Ice Cream", desc: "Persian ice cream with aromatic saffron and pistachios. Allergens: milk, nuts.", price: 145 },
        { name: "Faloodeh Shirazi", desc: "Traditional sorbet from Shiraz with thin starch noodles, rosewater and fresh lime, topped with cherry syrup.", price: 149 },
        { name: "Sholeh Zard", desc: "Persian saffron rice pudding with rosewater, cardamom and almonds, topped with cinnamon and pistachios. Allergens: almonds, pistachios.", price: 139 }
      ]
    },
    drikker: {
      label: "Drinks",
      heading: "Drinks",
      groups: [
        {
          title: "Soft drinks",
          items: [
            { name: "Mineral water / Coca-Cola / Cola Zero / Fanta / Sprite", price: 65 }
          ]
        },
        {
          title: "Beer",
          items: [
            { name: "7 Fjell Pilsner", price: 100 },
            { name: "7 Fjell Tropical IPA / Fløien IPA", price: 110 },
            { name: "7 Fjell Ginger Ninja / Småtøs", price: 115 },
            { name: "7 Fjell Golden Ale", desc: "Low alcohol.", price: 90 },
            { name: "7 Fjell Ginger Ninja", desc: "Alcohol-free.", price: 80 }
          ]
        },
        {
          title: "House specials",
          items: [
            { name: "Vermouth Spritz", desc: "A fresh, aromatic cocktail with Salvano Vermouth di Torino, Salvano Jhamel Brut and a touch of fresh rosemary.", price: 130 },
            { name: "Signature drink", desc: "A sophisticated cocktail with Salvano Barolo Chinato, Remonda Bollicine Rosé Cuvée, strawberry and a hint of lime.", price: 140 },
            { name: "Saffron 75", price: 165 },
            { name: "Persian Lemon Spritz", price: 160 },
            { name: "Pomegranate Negroni", price: 160 },
            { name: "Saffron Mule", price: 170 },
            { name: "Rose & Pistachio Martini", price: 165 }
          ]
        },
        {
          title: "Classics",
          items: [
            { name: "Gin & Tonic", price: 160 },
            { name: "Cuba Libre", price: 150 },
            { name: "Vodka Cranberry", price: 150 },
            { name: "Whiskey Ginger", price: 155 },
            { name: "Aperol Spritz", price: 155 }
          ]
        },
        {
          title: "Shots",
          items: [
            { name: "Patron Citrus", price: 130 },
            { name: "Saffron Honey", price: 130 },
            { name: "Persian Fire", price: 130 }
          ]
        },
        {
          title: "Sparkling wine",
          glassBottle: true,
          items: [
            { name: "Mont Ferrant L'Americano Brut", desc: "Catalonia, Spain.", glass: 175, bottle: 795 },
            { name: "Baron de Ley Sparkling Brut", desc: "Rioja, Spain.", glass: 215, bottle: 995 },
            { name: "Rathfinny Blanc de Noirs", desc: "Sussex, United Kingdom.", bottle: 1695 }
          ]
        },
        {
          title: "White wine",
          glassBottle: true,
          items: [
            { name: "La Familia Garganega", desc: "Veneto, Italy.", glass: 155, bottle: 695 },
            { name: "Hans Bausch Rheingau Riesling Trocken", desc: "Rheingau, Germany.", glass: 160, bottle: 725 },
            { name: "Jose Pariente Verdejo", desc: "Rueda, Spain. Sommelier's selection: fresh and complex – ideal with chicken and fish.", glass: 195, bottle: 895 },
            { name: "Hugel Gentil", desc: "Alsace, France. Sommelier's selection: elegant and aromatic – perfect with our starters.", glass: 175, bottle: 795 },
            { name: "Bucci V.D. Castelli Riserva", desc: "Marche, Italy.", bottle: 1195 }
          ]
        },
        {
          title: "Rosé wine",
          glassBottle: true,
          items: [
            { name: "Martín Códax Marieta Rosé", desc: "Castilla-Mancha, Spain.", glass: 165, bottle: 745 }
          ]
        },
        {
          title: "Red wine",
          glassBottle: true,
          items: [
            { name: "Blason Reserve G.S.M", desc: "Languedoc, France.", glass: 165, bottle: 745 },
            { name: "Vidal-Fleury Côtes du Rhône", desc: "Rhône, France. Sommelier's selection: full-bodied and balanced – a classic with Persian dishes.", glass: 185, bottle: 845 },
            { name: "Marraso Malbec", desc: "Agrelo, Argentina.", glass: 175, bottle: 795 },
            { name: "Vidal-Fleury Crozes Hermitage", desc: "Rhône, France.", bottle: 1295 },
            { name: "Flavabom Vine-Dried Shiraz", desc: "Southeast Australia, Australia.", glass: 215, bottle: 995 }
          ]
        },
        {
          title: "Dessert wine",
          glassBottle: true,
          items: [
            { name: "Inniskillin Vidal Gold", desc: "Niagara Peninsula, Canada.", glass: 265, bottle: 2495 }
          ]
        }
      ]
    }
  };

  function priceHTML(item){
    if (item.priceLabel) return item.priceLabel + (item.priceSuffix ? '<br><small>' + item.priceSuffix + '</small>' : '');
    if (item.glass && item.bottle) return 'Glass ' + item.glass + ',-<br>Bottle ' + item.bottle + ',-';
    if (item.bottle) return 'Bottle ' + item.bottle + ',-';
    if (item.glass) return 'Glass ' + item.glass + ',-';
    return item.price + ',-';
  }

  function renderItems(list){
    return list.map(function(item){
      return '' +
        '<div class="menu-item">' +
          '<div>' +
            '<div class="menu-item-name">' + item.name + '</div>' +
            (item.desc ? '<div class="menu-item-desc">' + item.desc + '</div>' : '') +
          '</div>' +
          '<div class="menu-item-price">' + priceHTML(item) + '</div>' +
        '</div>';
    }).join('');
  }

  function renderSection(key){
    var data = MENU[key];
    var el = document.querySelector('[data-menu-section="' + key + '"]');
    if (!el || !data) return;

    var html = '<div class="menu-section-head">' +
      '<p class="eyebrow">Our menu</p>' +
      '<h2>' + data.heading + '</h2>' +
      (data.note ? '<p>' + data.note + '</p>' : '') +
      '</div>';

    if (data.empty) {
      html += '<p class="menu-empty">' + data.empty + '</p>';
    } else if (data.groups) {
      html += data.groups.map(function(group){
        return '<h3 class="menu-group-title">' + group.title + '</h3>' +
          '<div class="menu-items">' + renderItems(group.items) + '</div>';
      }).join('');
    } else if (data.items) {
      html += '<div class="menu-items">' + renderItems(data.items) + '</div>';
    }

    el.innerHTML = html;
  }

  Object.keys(MENU).forEach(renderSection);

  // Scroll-spy for sticky tab nav
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu-tabs a'));
  var sections = tabs.map(function(tab){
    return document.getElementById(tab.getAttribute('href').slice(1));
  });

  function setActive(){
    var pos = window.scrollY + 160;
    var current = sections[0];
    sections.forEach(function(sec){ if (sec && sec.offsetTop <= pos) current = sec; });
    tabs.forEach(function(tab){
      tab.classList.toggle('active', current && tab.getAttribute('href') === '#' + current.id);
    });
  }
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });

  var tabWrap = document.querySelector('.menu-tabs');
  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      setTimeout(function(){
        var active = tabWrap.querySelector('a.active');
        if (active) tabWrap.scrollTo({ left: active.offsetLeft - 24, behavior: 'smooth' });
      }, 400);
    });
  });
})();
