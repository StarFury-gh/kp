import { type Component } from "@/shared/types";

import intelCorei3 from "/photos/intelCorei3.jpeg";
import placeholder from "/photos/placeholder.png";

export const MockComponents: Component[] = [
  // Processors
  {
    id: 1,
    name: "Intel Core i3",
    type: "процессор",
    manufacturer: "Intel",
    price: 14000,
    image: intelCorei3,
  },
  {
    id: 2,
    name: "Intel Core i5 12400F",
    type: "процессор",
    manufacturer: "Intel",
    price: 22000,
    image: placeholder,
  },
  {
    id: 3,
    name: "AMD Ryzen 7 5800X",
    type: "процессор",
    manufacturer: "AMD",
    price: 32000,
    image: placeholder,
  },
  // Graphics cards
  {
    id: 4,
    name: "AMD Radeon RX 5500 XT",
    type: "видеокарта",
    manufacturer: "AMD",
    price: 25000,
    image: placeholder,
  },
  {
    id: 5,
    name: "Nvidia RTX 4060",
    type: "видеокарта",
    manufacturer: "Nvidia",
    price: 38000,
    image: placeholder,
  },
  {
    id: 6,
    name: "Nvidia RTX 4090",
    type: "видеокарта",
    manufacturer: "Nvidia",
    price: 160000,
    image: placeholder,
  },
  // RAM
  {
    id: 7,
    name: "Kingston Fury Beast 8GB DDR4",
    type: "оперативная память",
    manufacturer: "Kingston",
    price: 3500,
    image: placeholder,
  },
  {
    id: 8,
    name: "G.Skill Trident Z RGB 16GB DDR4",
    type: "оперативная память",
    manufacturer: "G.Skill",
    price: 8200,
    image: placeholder,
  },
  {
    id: 9,
    name: "Corsair Vengeance 32GB DDR5",
    type: "оперативная память",
    manufacturer: "Corsair",
    price: 14500,
    image: placeholder,
  },
  // Storage drives
  {
    id: 10,
    name: "Samsung 870 EVO 250GB SSD",
    type: "жёсткий диск",
    manufacturer: "Samsung",
    price: 4200,
    image: placeholder,
  },
  {
    id: 11,
    name: "WD Blue 1TB HDD",
    type: "жёсткий диск",
    manufacturer: "WD",
    price: 5800,
    image: placeholder,
  },
  {
    id: 12,
    name: "Samsung 980 PRO 1TB NVMe SSD",
    type: "жёсткий диск",
    manufacturer: "Samsung",
    price: 12000,
    image: placeholder,
  },
  // Power supplies
  {
    id: 13,
    name: "Corsair CV450 450W",
    type: "блок питания",
    manufacturer: "Corsair",
    price: 4500,
    image: placeholder,
  },
  {
    id: 14,
    name: "Seasonic Core GM 650W",
    type: "блок питания",
    manufacturer: "Seasonic",
    price: 9800,
    image: placeholder,
  },
  {
    id: 15,
    name: "be quiet! Dark Power 13 1000W",
    type: "блок питания",
    manufacturer: "be quiet!",
    price: 22000,
    image: placeholder,
  },
];
