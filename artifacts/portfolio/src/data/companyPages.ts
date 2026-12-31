import { capitalEmblem, groupCompanies } from "@/data/group";
import airnex from "@/assets/work/airnex.webp";
import ajwa from "@/assets/work/ajwa.webp";
import alif from "@/assets/work/alif.webp";
import hawk from "@/assets/work/hawk.webp";
import home from "@/assets/work/home.webp";
import law from "@/assets/work/law.webp";
import wheel from "@/assets/work/wheel.webp";
import xspace from "@/assets/work/xspace.webp";
import z3 from "@/assets/work/z3.webp";
import z3Destinations from "@/assets/work/z3-destinations.webp";

const SITE = "https://1909.co.in";
const logoOf = (name: string) => groupCompanies.find((company) => company.name === name)?.logo ?? capitalEmblem;
const page = (name: string, shows: string, path: string, image: string) => ({
  name,
  shows,
  url: SITE + path,
  image,
  logo: logoOf(name),
});

// Screens of the group's public website, one page per company. No screen shows
// a customer or a customer's document.
export const companyPages = [
  page("The Capital Group", "Front page", "/", home),
  page("Z3 Overseas", "Study, work and settle abroad", "/z3-overseas", z3),
  page("Ajwa Cattles", "Livestock gallery", "/businesses/ajwa-cattles", ajwa),
  page("Alif Visas", "Travel guide", "/businesses/alif-visas", alif),
  page("The Hawk", "Construction figures", "/businesses/the-hawk", hawk),
  page("The Capital Group", "Wheel of 15 companies", "/#family", wheel),
  page("RK Law-Chambers", "Courts in numbers", "/businesses/rk-law-chambers", law),
  page("X-Space IT", "Industry charts", "/businesses/x-space-it", xspace),
  page("Z3 Overseas", "Destinations", "/z3-overseas", z3Destinations),
  page("Airnex Travel Hub", "Travel and aviation", "/businesses/airnex-travel-hub", airnex),
];
