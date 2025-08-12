import { Link } from "react-router-dom";
import mustard from "../assets/mustard.jpg"
import wheat from "../assets/wheat.jpg"
import rice from "../assets/rice.jpg"
import corn from "../assets/corn.jpg"
import barley from "../assets/barley.jpg"
import chickpeas from "../assets/chickpeas.jpg"
import lentils from "../assets/lentils.jpg"
import potato from "../assets/potato.jpg"
import tomato from "../assets/tomato.jpg"
import garlic from "../assets/garlic.jpg"
import onion from "../assets/onion.jpg"
import ginger from "../assets/ginger.jpg"
import moongdal from "../assets/moong dal.jpg"
import lemon from "../assets/lemon.jpg"
import sugarcane from "../assets/sugarcane.jpg"
import turmeric from "../assets/turmeric.jpg"
import coriander from "../assets/coriander.jpg"
import carrot from "../assets/carrot.jpg"
import beetroot from "../assets/beetroot.jpg"
import cabbage from "../assets/cabbage.jpg"
import cauliflower from "../assets/cauliflower.jpg"
import spinach from "../assets/spinach.jpg"
import drumstick from "../assets/drumstick.jpg"
import curryleaves from "../assets/curryleaves.jpg"
import brinjal from "../assets/brinjal.jpg"



const crops=[
  {
    id: 1,
    name: "Mustard",
    place: "Salem",
    price: 80,
    brand: "Nandhi",
    image: mustard,
    farmerId: "f1"
  },
  {
    id: 2,
    name: "Wheat",
    place: "Thanjavoor",
    price: 120,
    brand: "GreenGold",
    image: wheat,
    farmerId: "f2"
  },
  {
    id: 3,
    name: "Rice",
    place: "Coimbatore",
    price: 95,
    brand: "HarvestFresh",
    image: rice,
    farmerId: "3"
  },
  {
    id: 4,
    name: "Corn",
    place: "Erode",
    price: 60,
    brand: "AgriPure",
    image: corn,
    farmerId: "f4"
  },
  {
    id: 5,
    name: "Barley",
    place: "Trichy",
    price: 75,
    brand: "FarmWell",
    image: barley,
    farmerId: "f5"
  },
  {
    id: 6,
    name: "Chickpeas",
    place: "Madurai",
    price: 110,
    brand: "DesiHarvest",
    image:chickpeas,
    farmerId: "f6"
  },
  {
    id: 7,
    name: "Lentils",
    place: "Tirunelveli",
    price: 90,
    brand: "PulsePoint",
    image: lentils,
    farmerId: "f7"
  },
  {
    id: 8,
    name: "Onion",
    place: "Perambalur",
    price: 45,
    brand: "FreshRoots",
    image: onion,
    farmerId: "f8"
  },
  {
    id: 9,
    name: "Potato",
    place: "Theni",
    price: 50,
    brand: "RootFarm",
    image: potato,
    farmerId: "f9"
  },
  {
    id: 10,
    name: "Tomato",
    place: "Karur",
    price: 55,
    brand: "RedGold",
    image: tomato,
    farmerId: "f10"
  },
  {
    id: 11,
    name: "Garlic",
    place: "Thanjavur",
    price: 130,
    brand: "WhiteField",
    image: garlic,
    farmerId: "f11"
  },
  {
    id: 12,
    name: "Ginger",
    place: "Kanyakumari",
    price: 150,
    brand: "SpiceHarvest",
    image: ginger,
    farmerId: "f12"
  },
  {
    id: 13,
    name: "Moong dal",
    place: "Sivagangai",
    price: 85,
    brand: "EcoPulse",
    image: moongdal,
    farmerId: "f13"
  },
  {
    id: 14,
    name: "Lemon",
    place: "Tiruvannamalai",
    price: 10,
    brand: "PulsePro",
    image: lemon,
    farmerId: "f14"
  },
  {
    id: 15,
    name: "Sugarcane",
    place: "Vellore",
    price: 60,
    brand: "SweetHarvest",
    image: sugarcane,
    farmerId: "f15"
  },
  {
    id: 16,
    name: "Turmeric",
    place: "Erode",
    price: 145,
    brand: "GoldenRoot",
    image: turmeric,
    farmerId: "f16"
  },
  {
    id: 17,
    name: "Coriander",
    place: "Dindigul",
    price: 70,
    brand: "SpiceNest",
    image: coriander,
    farmerId: "f17"
  },
  {
    id: 18,
    name: "Curry leaves",
    place: "Cuddalore",
    price: 60,
    brand: "GreenLeaf",
    image: curryleaves,
    farmerId: "f18"
  },
  {
    id: 19,
    name: "Brinjal",
    place: "Salem",
    price: 35,
    brand: "PurpleFarm",
    image: brinjal,
    farmerId: "f19"
  },
  {
    id: 20,
    name: "Carrot",
    place: "Nilgiris",
    price: 40,
    brand: "OrangeRoot",
    image: carrot,
    farmerId: "f20"
  },
  {
    id: 21,
    name: "Beetroot",
    place: "Coimbatore",
    price: 38,
    brand: "RedField",
    image: beetroot,
    farmerId: "f21"
  },
  {
    id: 22,
    name: "Cabbage",
    place: "Pollachi",
    price: 30,
    brand: "GreenPatch",
    image: chickpeas,
    farmerId: "f22"
  },
  {
    id: 23,
    name: "Cauliflower",
    place: "Dharmapuri",
    price: 50,
    brand: "WhiteGold",
    image: cauliflower,
    farmerId: "f23"
  },
  {
    id: 24,
    name: "Spinach",
    place: "Ariyalur",
    price: 25,
    brand: "LeafFresh",
    image: spinach,
    farmerId: "f24"
  },
  {
    id: 25,
    name: "Drumstick",
    place: "Namakkal",
    price: 55,
    brand: "NatureSticks",
    image: drumstick,
    farmerId: "f25"
  }
]
export default crops;