export type AmbienceItem = {
  title: string;
  caption: string;
  photo: string;
  alt: string;
  /**
   * true = a stock photo that shows the mood, not The South Cafe itself.
   * When you have real photos of the cafe, put them in /public/ambience,
   * point `photo` at them and set this to false: the label disappears.
   */
  representative: boolean;
};

export const AMBIENCE: AmbienceItem[] = [
  { title: "Open-Air Courtyard", caption: "Colourful umbrellas, red wicker chairs and plenty of green.",
    photo: "/ambience/garden-seating.jpg", alt: "Leafy open-air cafe seating", representative: true },
  { title: "Warm Hanging Lights", caption: "Strings of warm light once the sun goes down.",
    photo: "/ambience/string-lights.jpg", alt: "Diners under warm string lights", representative: true },
  { title: "Indoor Seating", caption: "Woven pendant lamps and a hanging egg chair inside.",
    photo: "/ambience/indoor-seating.jpg", alt: "Bright cafe interior with tables and chairs", representative: true },
  { title: "Family & Friends", caption: "Big plates, bigger conversations.",
    photo: "/ambience/friends.jpg", alt: "Friends sharing food at a table", representative: true },
  { title: "Cosy Corners", caption: "Rustic bamboo huts and quiet tables for two.",
    photo: "/ambience/cosy-corner.jpg", alt: "Cosy cafe table by a window with plants", representative: true },
  { title: "Fresh From The Kitchen", caption: "High-flame woks and hot tawas, all day.",
    photo: "/ambience/kitchen-fire.jpg", alt: "Chef tossing a flaming wok", representative: true },
  { title: "Made For Big Groups", caption: "Students, families and the whole squad: there's room for everyone.",
    photo: "/ambience/group-dining.jpg", alt: "A large group dining together", representative: true },
];
