import MDXComponents from "@theme-original/MDXComponents";
import MultipleChoice from "@site/src/components/MultipleChoice";

// Components every chapter can use without an import:
// <MultipleChoice> (src/components/MultipleChoice) for practice questions.
export default {
  ...MDXComponents,
  MultipleChoice,
};
