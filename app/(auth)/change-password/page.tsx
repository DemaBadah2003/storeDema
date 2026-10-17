import { Suspense } from "react";
import ChangePasswordForm from "@/app/components/auth/change-password-form";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ChangePasswordForm />
    </Suspense>
  );
}
