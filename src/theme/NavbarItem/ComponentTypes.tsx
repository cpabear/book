import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import ReaderSettingsNavbarItem from "@site/src/components/ReaderSettings";

// Registers custom navbar item types for docusaurus.config.ts.
export default {
  ...ComponentTypes,
  "custom-readerSettings": ReaderSettingsNavbarItem,
};
