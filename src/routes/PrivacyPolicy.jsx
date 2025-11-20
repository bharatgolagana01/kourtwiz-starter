import LegalDocument from "../components/LegalDocument";
import { PRIVACY_POLICY_TEXT } from "../content/legal";

export default function PrivacyPolicy() {
  return <LegalDocument title="Privacy Policy" text={PRIVACY_POLICY_TEXT} />;
}
