import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

addons.setConfig({
  theme: create({
    base: "dark",
    brandTitle: "PMSP Design System",
    brandUrl: "https://smdu-sp.github.io/pmsp-design-system/",
    brandTarget: "_self",
    brandImage: "./smul_azul.png",
    colorPrimary: "#0b3299",
    colorSecondary: "#3b82f6",
  }),
});
