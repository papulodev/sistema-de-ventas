export type NavMenuItems = (typeof navMenuItems)[0];

export const navMenuItems = [
  {
    label: "Home",
    icon: "House",
    href: "/",
    type: "item",
  },
  {
    label: "Vender",
    icon: "Store",
    href: "/vender",
    type: "item",
  },
  {
    label: "Kardex",
    icon: "PackageOpen",
    href: "/kardex",
    type: "item",
  },
  {
    label: "Reportes",
    icon: "Clipboard",
    href: "/reportes",
    type: "item",
  },

];

export const anotherMenuItems = [
  {
    label: "Configuracion",
    icon: "Settings",
    href: "/configurations",
    type: "item",
  },
]