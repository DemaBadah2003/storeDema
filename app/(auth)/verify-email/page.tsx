import { Suspense } from "react";
import VerifyEmailForm from "@/app/components/auth/verify-email-form";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailForm />
    </Suspense>
  );
}
