import LegalDocument from "../components/LegalDocument";
import { TERMS_OF_USE_TEXT } from "../content/legal";

export default function TermsOfUse() {
  return <LegalDocument title="Terms of Use" text={TERMS_OF_USE_TEXT} />;
}
