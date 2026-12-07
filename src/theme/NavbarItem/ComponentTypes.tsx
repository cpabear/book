import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import ReaderSettingsNavbarItem from "@site/src/components/ReaderSettings";
import AskAINavbarItem from "@site/src/components/AskAI/NavbarItem";

// Registers custom navbar item types for docusaurus.config.ts.
export default {
  ...ComponentTypes,
  "custom-readerSettings": ReaderSettingsNavbarItem,
  "custom-askAi": AskAINavbarItem,
};
