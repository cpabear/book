import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import TextSizeNavbarItem from "@site/src/components/TextSize";

// Registers custom navbar item types for docusaurus.config.ts.
export default {
  ...ComponentTypes,
  "custom-textSize": TextSizeNavbarItem,
};
