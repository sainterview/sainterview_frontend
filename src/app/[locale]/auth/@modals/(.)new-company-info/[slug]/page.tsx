import React from "react";
import Modal from "@/components/custom/modal";
import {
  OrganisationInformation,
  PersonalInformation,
  TermsAndConditions,
  VerifyOTP,
} from "@/components/create-company";
interface ComponentsMap {
  [key: string]: React.ComponentType<any>;
}

const componentsMap: ComponentsMap = {
  "terms-and-conditions": TermsAndConditions,
  "personal-information": PersonalInformation,
  "organisation-information": OrganisationInformation,
  "verify-email": VerifyOTP,
};

export default function PhotoModal({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const Component = componentsMap[slug] || (() => <Modal>fdlk</Modal>);

  return (
    <Modal>
      <Component />
    </Modal>
  );
}
