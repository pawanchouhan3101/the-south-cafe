export type CategoryId = "south" | "chinese" | "fast" | "main" | "drinks";

export const CATEGORIES: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "south", label: "South Indian" },
  { id: "chinese", label: "Chinese" },
  { id: "fast", label: "Fast Food" },
  { id: "main", label: "Main Course" },
  { id: "drinks", label: "Beverages" },
];

/** Drawn stand-ins for dishes we have no matching photograph of. */
export type Illustration = "uttapam" | "manchurian";

export type Dish = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image?: string;
  illustration?: Illustration;
  veg?: boolean;
  tag?: string;
};

/**
 * Prices are intentionally not listed: the cafe has not published a menu
 * with prices, so cards say "Price at the counter" instead of inventing numbers.
 */
export const DISHES: Dish[] = [
  { id: "masala-dosa", name: "Masala Dosa", category: "south", image: "/food/dosa.jpg", tag: "Signature",
    description: "Paper-thin, golden and crisp, rolled around spiced potato masala. Served with coconut chutney and sambar." },
  { id: "idli", name: "Steamed Idli", category: "south", image: "/food/idli.jpg",
    description: "Pillow-soft rice and lentil cakes, steamed fresh and served with chutney." },
  { id: "idli-vada", name: "Idli Vada", category: "south", image: "/food/idli-vada.jpg",
    description: "The classic pair: soft idli and crunchy medu vada with a bowl of hot sambar." },
  { id: "uttapam", name: "Uttapam", category: "south", illustration: "uttapam",
    description: "A thick, soft rice pancake topped with onion, tomato, capsicum and fresh coriander." },
  { id: "noodles", name: "Hakka Noodles", category: "chinese", image: "/food/noodles.jpg",
    description: "Wok-tossed noodles with crunchy vegetables, soy and a smoky high-flame finish." },
  { id: "manchurian", name: "Manchurian", category: "chinese", illustration: "manchurian",
    description: "Crispy vegetable dumplings in a glossy garlic, ginger and soy gravy." },
  { id: "fried-rice", name: "Fried Rice", category: "chinese", image: "/food/fried-rice.jpg",
    description: "Fluffy rice tossed with vegetables and spring onion, Indo-Chinese style." },
  { id: "pizza", name: "Cheesy Pizza", category: "fast", image: "/food/pizza.jpg", tag: "Crowd favourite",
    description: "A golden crust loaded with melted cheese, herbs and fresh toppings." },
  { id: "pasta", name: "Creamy Pasta", category: "fast", image: "/food/pasta.jpg",
    description: "Penne in a rich, saucy finish with herbs and a generous grating of cheese." },
  { id: "sandwich", name: "Grilled Sandwich", category: "fast", image: "/food/sandwich.jpg",
    description: "Toasty, golden-pressed sandwich with a cool chutney and dip on the side." },
  { id: "paneer-butter-masala", name: "Paneer Butter Masala", category: "main", image: "/food/paneer-butter-masala.jpg", tag: "Chef's pick",
    description: "Soft paneer in a velvety tomato and butter gravy. Best with hot naan." },
  { id: "dal-makhani", name: "Dal Makhani", category: "main", image: "/food/curries.jpg",
    description: "Black lentils slow-cooked with butter and cream until deep, rich and smoky." },
  { id: "paneer-tikka", name: "Tandoori Paneer Tikka", category: "main", image: "/food/paneer-tikka.jpg",
    description: "Marinated paneer, peppers and onion, charred in the tandoor." },
  { id: "shake", name: "Thick Shakes", category: "drinks", image: "/food/shake.jpg",
    description: "Thick, creamy and indulgent. Chocolate, Oreo and more." },
  { id: "mocktails", name: "Mocktails", category: "drinks", image: "/food/mocktails.jpg", tag: "Instagrammable",
    description: "Bright, fizzy, fruity creations, made fresh at the bar." },
  { id: "juice", name: "Fresh Juices", category: "drinks", image: "/food/juice.jpg",
    description: "Squeezed to order, cold and refreshing." },
  { id: "coffee", name: "Coffee", category: "drinks", image: "/food/coffee.jpg",
    description: "Hot and frothy, or cold and strong. Your call." },
  { id: "tea", name: "Tea", category: "drinks", image: "/food/tea.jpg",
    description: "A warm cup for every conversation." },
];

export type ShowcaseChapter = {
  id: CategoryId;
  index: string;
  title: string;
  kicker: string;
  dishes: string;
  description: string;
  image: string;
  accent: string;
};

export const SHOWCASE: ShowcaseChapter[] = [
  { id: "south", index: "01", title: "South Indian", kicker: "Where it all began", dishes: "Masala Dosa · Idli · Uttapam",
    description: "Batter fermented overnight, griddles kept hot all day, and chutneys ground fresh every morning.",
    image: "/food/dosa-leaf.jpg", accent: "#E9B44C" },
  { id: "chinese", index: "02", title: "Chinese", kicker: "Fire in the wok", dishes: "Hakka Noodles · Manchurian",
    description: "High flame, quick hands, and the smoky wok flavour Indo-Chinese is loved for.",
    image: "/food/noodles.jpg", accent: "#D96B32" },
  { id: "fast", index: "03", title: "Fast Food", kicker: "Cravings, answered", dishes: "Pizza · Pasta · Sandwiches",
    description: "Stretchy cheese, golden crusts and toasted edges for when you just want comfort.",
    image: "/food/pizza.jpg", accent: "#E9B44C" },
  { id: "main", index: "04", title: "Main Course", kicker: "North Indian soul", dishes: "Paneer Butter Masala · Dal Makhani",
    description: "Slow-simmered gravies, butter, cream and patience. Tear the naan and dig in.",
    image: "/food/paneer-butter-masala.jpg", accent: "#D96B32" },
  { id: "drinks", index: "05", title: "Beverages", kicker: "Sip, chill, repeat", dishes: "Shakes · Juices · Mocktails",
    description: "Thick shakes, cold-pressed juices and fizzy mocktails, made to sip slowly with friends.",
    image: "/food/mocktails.jpg", accent: "#E9B44C" },
];
