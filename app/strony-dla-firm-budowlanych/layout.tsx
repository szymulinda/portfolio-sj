import BudowlaneHeader from "@/components/budowlane/BudowlaneHeader";
import BudowlaneFooter from "@/components/budowlane/BudowlaneFooter";
import { BudowlaneFormProvider } from "@/components/budowlane/BudowlaneFormContext";

export default function BudowlaneLayout({ children }: { children: React.ReactNode }) {
  return (
    <BudowlaneFormProvider>
      <BudowlaneHeader />
      {children}
      <BudowlaneFooter />
    </BudowlaneFormProvider>
  );
}
