import React, { useState } from "react";

interface MenuItem {
  id: number;
  title: string;
  category: string;
  price: number;
  img: string;
  desc: string;
}

const menu: MenuItem[] = [
  {
    id: 1,
    title: "Buttermilk Pancakes",
    category: "breakfast",
    price: 15.99,
    img: "./src/assets/img/item-1.jpeg",
    desc: "I'm baby woke mlkshk wolf bitters live-edge blue bottle, hammock freegan copper mug whatever cold-pressed",
  },
  {
    id: 2,
    title: "Diner Double",
    category: "lunch",
    price: 13.99,
    img: "./src/assets/img/item-2.jpeg",
    desc: "vaporware iPhone mumblecore selvage raw denim slow-carb leggings gochujang helvetica man braid jianbing. Marfa thundercats",
  },
  {
    id: 3,
    title: "Godzilla Milkshake",
    category: "shakes",
    price: 6.99,
    img: "./src/assets/img/item-3.jpeg",
    desc: "ombucha chillwave fanny pack 3 wolf moon street art photo booth before they sold out organic viral.",
  },
  {
    id: 4,
    title: "country delight",
    category: "breakfast",
    price: 20.99,
    img: "./src/assets/img/item-4.jpeg",
    desc: "Shabby chic keffiyeh neutra snackwave pork belly shoreditch. Prism austin mlkshk truffaut,",
  },
  {
    id: 5,
    title: "egg attack",
    category: "breakfast",
    price: 22.99,
    img: "./src/assets/img/item-5.jpeg",
    desc: "franzen vegan pabst bicycle rights kickstarter pinterest meditation farm-to-table 90's pop-up",
  },
  {
    id: 6,
    title: "oreo dream",
    category: "shakes",
    price: 18.99,
    img: "./src/assets/img/item-6.jpeg",
    desc: "Portland chicharrones ethical edison bulb, palo santo craft beer chia heirloom iPhone everyday",
  },
  {
    id: 7,
    title: "bacon overflow",
    category: "lunch",
    price: 22.99,
    img: "./src/assets/img/item-7.jpeg",
    desc: "carry jianbing normcore freegan. Viral single-origin coffee live-edge, pork belly cloud bread iceland put a bird",
  },
  {
    id: 8,
    title: "American Classic",
    category: "lunch",
    price: 12.99,
    img: "./src/assets/img/item-8.jpeg",
    desc: "on it tumblr kickstarter thundercats migas everyday carry squid palo santo leggings. Food truck truffaut" },
  {
    id: 9,
    title: "Quarantine Buddy",
    category: "shakes",
    price: 16.99,
    img: "./src/assets/img/item-9.jpeg",
    desc: "skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing." },
  {
    id: 10,
    title: "Bison Steak",
    category: "dinner",
    price: 22.99,
    img: "./src/assets/img/item-10.jpeg",
    desc: "skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing."  },
  
];

const allCategories = ["all", ...new Set(menu.map((item) => item.category))];

const App: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(menu);

  const filterItems = (category: string) => {
    if (category === "all") {
      setItems(menu);
    } else {
      setItems(menu.filter((item) => item.category === category));
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="text-center mb-8">
        <h2 className="text-4xl text-gray-800 font-bold">Our Menu</h2>
        <div className="w-24 h-1 bg-[#c59d5f] mx-auto mt-2"></div>
      </section>

      
      <div className="flex justify-center gap-4 my-6 flex-wrap">
        {allCategories.map((category, index) => (
          <button
            key={index}
            onClick={() => filterItems(category)}
            className=" shadow-xl/20 shadow-b-2 shadow-r-[3px]  focus:bg-[#c59d5f] cursor-pointer duration-400 focus:text-white border-2 border-[#c59d5f]  hover:text-white hover:bg-[#c59d5f] text-[#c59d5f] px-4 py-2 rounded-lg transition-all"
          >
            {category}
          </button>
        ))}
      </div>

      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        {items.map(({ id, title, img, desc, price }) => (
          <article key={id} className=" items-center  rounded-lg p-4 flex flex-row gap-3">
            <img src={img} alt={title} className="w-[350px] h-[140px] border-4 border-[#c59d5f]  rounded-md" />
            <div className="flex flex-col gap-" >
              <div className="flex justify-between mt-2">
              <h4 className="font-bold text-lg tracking-[3px]">{title}</h4>
              <p className="text-[#c59d5f] text-[17px] tracking-widest font-semibold">${price}</p>
              </div>
              <span className="font-light">.......................................................................................</span>
              <p className="text-gray-600 mt-4 ">{desc}</p>
            </div>
            
          </article>
        ))}
      </div>
    </main>
  );
};

export default App;

