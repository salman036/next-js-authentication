import CheckoutPage from "@/components/CheckoutPage";
import { LIGHT_BORDER_COLOR } from "@/lib/Constants";
import {Profiler, Suspense, lazy} from "react";

// const CheckoutPage = lazy(() => import("@/components/CheckoutPage"));
const Checkout = () => {
  return (
    <div className="min-h-screen">
      <Profiler id="App">
        <div className={`h-[54px] bg-[${LIGHT_BORDER_COLOR}]`}></div>
        <div className="bg-[#fff]">
          <div className="container">
              <div className="pt-[54px]">
                <Suspense fallback={<p>Loading....</p>}>
                  <CheckoutPage />
                </Suspense>
              </div>
          </div>
        </div>
      </Profiler>
    </div>
  );
};

export default Checkout;
